import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMetricsFromDimensions,
  selectOpeningVideo,
} from '../openingVideoSelector.ts';
import {
  ALLOWED_BG,
  DEFAULT_OPENING_BG,
  classifySampledSpots,
  computeVideoFitMode,
  isValidNonBlackHex,
  medianOfNumbers,
  rgbDistance,
} from '../openingBgDetector.ts';

describe('Task 2B: Opening Video Selection (Family A Tablets & Family B Phone/Chromebook)', () => {
  it('selects exact matches for all 8 landscape tablet resolutions (Family A)', () => {
    const cases: Array<[number, number, string]> = [
      [1920, 1200, 'Kuroopening1920x1200_32cbcd02.mp4'],
      [2000, 1200, 'Kuroopening2000x1200_06100cd5.mp4'],
      [2560, 1600, 'Kuroopening2560x1600_0a5a9f96.mp4'],
      [2360, 1640, 'Kuroopening2360x1640_30d91090.mp4'],
      [2160, 1620, 'Kuroopening2160x1620_28168cfd.mp4'],
      [2266, 1488, 'Kuroopening2266x1488_d67e0c5f.mp4'],
      [2420, 1668, 'Kuroopening2420x1668_91012482.mp4'],
      [2316, 1512, 'Kuroopening2316x1512_e2324993.mp4'],
    ];
    for (const [w, h, expected] of cases) {
      const res = selectOpeningVideo(buildMetricsFromDimensions(w, h, 2, true));
      assert.equal(res.family, 'A-tablet', `Expected Family A for ${w}x${h}`);
      assert.equal(res.primary.fileName, expected);
    }
  });

  it('uses closest aspect then smallest >= screen (else largest) in Family A', () => {
    // 1.60 aspect, larger than 1920x1200 but <= 2560x1600 -> 2560x1600
    const mid160 = selectOpeningVideo(buildMetricsFromDimensions(2400, 1500, 2, true));
    assert.equal(mid160.family, 'A-tablet');
    assert.equal(mid160.primary.fileName, 'Kuroopening2560x1600_0a5a9f96.mp4');

    // 1.60 aspect, smaller than both (S = 1100 -> 1760x1100) -> smallest >= screen = 1920x1200
    const small160 = selectOpeningVideo(buildMetricsFromDimensions(1760, 1100, 2, true));
    assert.equal(small160.family, 'A-tablet');
    assert.equal(small160.primary.fileName, 'Kuroopening1920x1200_32cbcd02.mp4');

    // 1.60 aspect, larger than both (3200x2000) -> none >= screen -> largest = 2560x1600
    const huge160 = selectOpeningVideo(buildMetricsFromDimensions(3200, 2000, 2, true));
    assert.equal(huge160.family, 'A-tablet');
    assert.equal(huge160.primary.fileName, 'Kuroopening2560x1600_0a5a9f96.mp4');
  });

  it('routes Chromebooks (16:9, aspect 1.778 > 1.72) and portrait tablets to Family B', () => {
    const chromebook1080 = selectOpeningVideo(buildMetricsFromDimensions(1920, 1080, 1, true));
    assert.equal(chromebook1080.family, 'B-standard');
    assert.equal(chromebook1080.primary.fileName, 'KuropeningH.mp4');

    const chromebook1440 = selectOpeningVideo(buildMetricsFromDimensions(2560, 1440, 2, true));
    assert.equal(chromebook1440.family, 'B-standard');
    assert.equal(chromebook1440.primary.fileName, 'KuroopeningH1440_46ffb293.mp4');

    const portraitTablet = selectOpeningVideo(buildMetricsFromDimensions(1600, 2560, 2, false));
    assert.equal(portraitTablet.family, 'B-standard');
    assert.equal(portraitTablet.primary.fileName, 'KuroopeningV1440_1306c1f8.mp4');
  });

  it('enforces Family B 1% tolerance tier edges (720/727/728, 1080/1091/1092, 1440)', () => {
    const edgeCases: Array<[number, number, boolean, string]> = [
      [720, 1280, false, 'KuroopeningV720_a1932b90.mp4'],
      [727, 1600, false, 'KuroopeningV720_a1932b90.mp4'],
      [728, 1600, false, 'KuropeningV.mp4'],
      [1080, 2400, false, 'KuropeningV.mp4'],
      [1091, 2400, false, 'KuropeningV.mp4'],
      [1092, 2400, false, 'KuroopeningV1440_1306c1f8.mp4'],
      [1440, 3200, false, 'KuroopeningV1440_1306c1f8.mp4'],
      [1280, 720, true, 'KuroopeningH720_48ca5bd7.mp4'],
      [1600, 727, true, 'KuroopeningH720_48ca5bd7.mp4'],
      [1600, 728, true, 'KuropeningH.mp4'],
      [2400, 1080, true, 'KuropeningH.mp4'],
      [2400, 1091, true, 'KuropeningH.mp4'],
      [2400, 1092, true, 'KuroopeningH1440_46ffb293.mp4'],
      [3200, 1440, true, 'KuroopeningH1440_46ffb293.mp4'],
    ];

    for (const [w, h, land, expected] of edgeCases) {
      const sel = selectOpeningVideo(buildMetricsFromDimensions(w, h, 2, land));
      assert.equal(sel.family, 'B-standard', `Expected Family B for ${w}x${h} land=${land}`);
      assert.equal(sel.primary.fileName, expected, `Failed edge ${w}x${h} land=${land}`);
    }
  });
});

describe('Task 2A-2 & 2C: BG Detection, Uniformity, Distance Snap & Object-Fit', () => {
  it('snaps decoded RGB(0,3,11) to #00040C and RGB(0,0,9) to #00010A', () => {
    const phoneSpots = Array(8).fill({ r: 0, g: 3, b: 11 });
    const phoneRes = classifySampledSpots(
      phoneSpots,
      Array(64).fill(0),
      Array(64).fill(3),
      Array(64).fill(11),
      'KuropeningH.mp4'
    );
    assert.equal(phoneRes.openingBg, '#00040C');
    assert.equal(phoneRes.uniform, true);
    assert.equal(phoneRes.warning, undefined);

    const tabletSpots = Array(8).fill({ r: 0, g: 0, b: 9 });
    const tabletRes = classifySampledSpots(
      tabletSpots,
      Array(64).fill(0),
      Array(64).fill(0),
      Array(64).fill(9),
      'Kuroopening2560x1600_0a5a9f96.mp4'
    );
    assert.equal(tabletRes.openingBg, '#00010A');
    assert.equal(tabletRes.uniform, true);
    assert.equal(tabletRes.warning, undefined);
  });

  it('uses sampled color and warns when distance > 12 from ALLOWED_BG, never emitting #000000', () => {
    const spots = Array(8).fill({ r: 20, g: 30, b: 50 });
    const res = classifySampledSpots(
      spots,
      Array(64).fill(20),
      Array(64).fill(30),
      Array(64).fill(50),
      'custom.mp4'
    );
    assert.equal(res.openingBg, '#141E32');
    assert.ok(res.warning && res.warning.includes('> 12'));

    assert.equal(isValidNonBlackHex('#000000'), false);
    assert.equal(isValidNonBlackHex('#00040C'), true);
    assert.equal(isValidNonBlackHex('#00010A'), true);
    assert.ok(ALLOWED_BG.includes(DEFAULT_OPENING_BG));
  });

  it('computes object-fit contain vs cover (<5% crop only when non-uniform edges)', () => {
    assert.equal(computeVideoFitMode(1920, 1080, 1080, 2400, true), 'contain');
    assert.equal(computeVideoFitMode(1920, 1080, 1960, 1080, false), 'cover');
    assert.equal(computeVideoFitMode(1920, 1080, 2400, 1080, false), 'contain');
    assert.ok(rgbDistance({ r: 0, g: 3, b: 11 }, { r: 0, g: 4, b: 12 }) < 2);
  });
});
