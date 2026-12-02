import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Download,
  FileText,
  NotebookPen,
  Play,
  Search,
  Trash2,
} from 'lucide-react';
import { ViewerNoteDoc, ViewerNoteKind } from '../types';
import {
  deleteVideoNote,
  exportNotesJson,
  exportNotesMarkdown,
  getAllUserNotes,
} from '../services/powerToolsService';
import { triggerTextFileDownload } from '../utils/libraryPortability';
import {
  formatTimestampSec,
  renderSafeMarkdownToHtml,
} from '../utils/markdownAndTimestamps';
import { useToastStore } from '../store/useToastStore';
import { useInitialListStaggerAllowed } from '../config/transitions';
import { AnimatedListItem } from '../components/common/MotionPrimitives';
import { soundManager } from '../services/soundManager';
import { useT } from '../i18n';

export const MyNotesPage: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { t } = useT();

  const [notes, setNotes] = useState<ViewerNoteDoc[]>([]);
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | ViewerNoteKind>('all');
  const [loading, setLoading] = useState(true);
  const allowNotesStagger = useInitialListStaggerAllowed(!loading && notes.length > 0);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getAllUserNotes(query, kindFilter);
      setNotes(list);
    } finally {
      setLoading(false);
    }
  }, [query, kindFilter]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const handleDelete = async (note: ViewerNoteDoc) => {
    await deleteVideoNote(note.id, note.videoId);
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
    addToast(t('Note deleted', 'Catatan dihapus'), 'info');
  };

  const handleExportMd = () => {
    const md = exportNotesMarkdown(notes);
    triggerTextFileDownload(`kurotube-notes-${Date.now()}.md`, md, 'text/markdown;charset=utf-8');
    addToast(t('Notes exported to Markdown (.md)', 'Catatan diekspor ke Markdown (.md)'), 'success');
  };

  const handleExportJson = () => {
    const json = exportNotesJson(notes);
    triggerTextFileDownload(`kurotube-notes-${Date.now()}.json`, json, 'application/json');
    addToast(t('Notes exported to JSON (.json)', 'Catatan diekspor ke JSON (.json)'), 'success');
  };

  const handleMarkdownClick = (videoId: string, e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const tsBtn = target?.closest?.('[data-kuro-ts]') as HTMLElement | null;
    if (tsBtn) {
      const sec = Number(tsBtn.getAttribute('data-kuro-ts'));
      if (Number.isFinite(sec)) {
        soundManager.playNavigation();
        navigate(`/watch/${videoId}?t=${Math.floor(sec)}`);
      }
    }
  };

  return (
    <div
      data-testid="my_notes_page"
      className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#242e44]">
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-extrabold text-white flex items-center gap-2">
            <NotebookPen className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <span>{t('My Notes & Bookmarks', 'Catatan & Bookmark Saya')}</span>
          </h1>
          <p className="text-xs text-slate-400">
            {t(
              'Personal Markdown notes & timestamp markers saved locally and search-indexed',
              'Catatan pribadi Markdown & penanda waktu tersimpan lokal + terindeks pencarian'
            )}
          </p>
        </div>
      </div>

      {/* Search & Export Toolbar */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search note text, bookmark labels, or video titles...', 'Cari isi catatan, label bookmark, atau judul video...')}
            aria-label={t('Search my notes', 'Cari catatan saya')}
            data-testid="notes_search_input"
            className="w-full min-h-[48px] rounded-xl bg-[#0c1220] border border-[#242e44] pl-10 pr-3.5 text-xs sm:text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#38bdf8]"
          />
        </div>

        <div className="flex flex-nowrap items-center justify-between gap-1 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {(
              [
                { id: 'all', label: t('All', 'Semua') },
                { id: 'note', label: t('Notes', 'Catatan') },
                { id: 'bookmark', label: 'Bookmark' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                data-sfx="regular"
                onClick={() => setKindFilter(f.id)}
                className={`kuro-press min-h-[40px] px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  kindFilter === f.id
                    ? 'bg-[#38bdf8] text-[#050811] border-[#38bdf8]'
                    : 'bg-[#141824] border-[#242e44] text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              data-sfx="confirm"
              onClick={handleExportMd}
              disabled={notes.length === 0}
              data-testid="export_notes_md_btn"
              className="kuro-press min-h-[40px] px-2 sm:px-2.5 rounded-xl bg-[#141824] hover:bg-[#1a2234] border border-[#242e44] disabled:opacity-40 text-[11px] sm:text-xs font-bold text-slate-200 flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#38bdf8] shrink-0" />
              <span>.MD</span>
            </button>
            <button
              type="button"
              data-sfx="confirm"
              onClick={handleExportJson}
              disabled={notes.length === 0}
              data-testid="export_notes_json_btn"
              className="kuro-press min-h-[40px] px-2 sm:px-2.5 rounded-xl bg-[#141824] hover:bg-[#1a2234] border border-[#242e44] disabled:opacity-40 text-[11px] sm:text-xs font-bold text-slate-200 flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#f472b6] shrink-0" />
              <span>.JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notes List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-24 rounded-2xl bg-[#0c1220] border border-[#242e44] animate-pulse" />
          ))}
        </div>
      ) : notes.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#0c1220] border border-dashed border-[#242e44] text-center space-y-2">
          <NotebookPen className="w-8 h-8 text-slate-500 mx-auto" />
          <p className="text-sm font-bold text-white">{t('No notes or bookmarks yet', 'Belum ada catatan atau bookmark')}</p>
          <p className="text-xs text-slate-400">
            {t(
              'Open any video player to create Markdown timestamp notes or color bookmarks on the seek bar.',
              'Buka pemutar video lalu buat catatan timestamp Markdown atau bookmark berwarna pada seek bar.'
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notes.map((note, index) => {
            const color = note.color || (note.kind === 'bookmark' ? '#38bdf8' : '#a855f7');
            return (
              <AnimatedListItem key={note.id} index={index} allowStagger={allowNotesStagger}>
              <div
                data-testid={`note_item_${note.id}`}
                className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5"
                style={{ borderLeftWidth: 4, borderLeftColor: color }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black uppercase"
                        style={{ backgroundColor: `${color}22`, color }}
                      >
                        {note.kind === 'bookmark' ? (
                          <Bookmark className="w-3 h-3" />
                        ) : (
                          <NotebookPen className="w-3 h-3" />
                        )}
                        <span>{note.kind === 'bookmark' ? note.title || 'Bookmark' : t('Note', 'Catatan')}</span>
                      </span>
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => navigate(`/watch/${note.videoId}?t=${Math.floor(note.timeSec)}`)}
                        className="kuro-press px-2 py-0.5 rounded-md bg-[#182235] text-[#38bdf8] font-mono text-[11px] font-bold inline-flex items-center gap-1 hover:bg-[#21304a] cursor-pointer transition-colors"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>{formatTimestampSec(note.timeSec)}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      data-sfx="navigation"
                      onClick={() => navigate(`/watch/${note.videoId}?t=${Math.floor(note.timeSec)}`)}
                      className="text-left text-xs font-bold text-slate-200 hover:text-white truncate block w-full mt-1 cursor-pointer"
                    >
                      {note.videoTitle || `Video #${note.videoId}`}
                    </button>
                  </div>

                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => handleDelete(note)}
                    aria-label={t('Delete note', 'Hapus catatan')}
                    className="kuro-press min-w-[44px] min-h-[44px] rounded-xl text-rose-300 hover:bg-rose-500/15 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {note.text && (
                  <div
                    onClick={(e) => handleMarkdownClick(note.videoId, e)}
                    className="text-xs text-slate-200 leading-relaxed prose prose-invert max-w-none break-words"
                    dangerouslySetInnerHTML={{
                      __html: renderSafeMarkdownToHtml(note.text),
                    }}
                  />
                )}
              </div>
              </AnimatedListItem>
            );
          })}
        </div>
      )}
    </div>
  );
};
