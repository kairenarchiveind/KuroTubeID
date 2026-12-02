import React from 'react';

const MAX_CACHE_SIZE = 2000;
const svgDataUriCache = new Map<string, string>();

const PRESERVED_CAMEL_ATTRS = new Set<string>([
  'viewBox',
  'preserveAspectRatio',
  'gradientUnits',
  'gradientTransform',
  'patternUnits',
  'patternTransform',
  'clipPathUnits',
  'spreadMethod',
  'stdDeviation',
  'baseFrequency',
  'numOctaves',
  'tableValues',
  'markerWidth',
  'markerHeight',
  'refX',
  'refY',
  'textLength',
  'lengthAdjust',
  'startOffset',
  'pathLength',
  'filterUnits',
  'primitiveUnits',
  'xmlns',
]);

const SKIP_JSX_PROPS = new Set<string>([
  'children',
  'key',
  'ref',
  'className',
  'style',
  'dangerouslySetInnerHTML',
  'aria-hidden',
]);

function escapeXmlText(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXmlAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toSvgAttrName(key: string): string {
  if (PRESERVED_CAMEL_ATTRS.has(key)) return key;
  return key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

export function serializeSvgNodeToXml(node: React.ReactNode, isRoot = false): string {
  if (node === null || node === undefined || typeof node === 'boolean') {
    return '';
  }
  if (typeof node === 'string' || typeof node === 'number') {
    const str = String(node);
    return escapeXmlText(str);
  }
  if (Array.isArray(node)) {
    let out = '';
    for (let i = 0; i < node.length; i++) {
      out += serializeSvgNodeToXml(node[i], isRoot && node.length === 1);
    }
    return out;
  }
  if (!React.isValidElement(node)) {
    return '';
  }

  const el = node as React.ReactElement<Record<string, unknown>>;
  const elType = el.type as unknown;
  const props = el.props || {};

  // React.Fragment
  if (elType === React.Fragment) {
    return serializeSvgNodeToXml(props.children as React.ReactNode, isRoot);
  }

  // React.memo wrapper
  if (typeof elType === 'object' && elType !== null && 'type' in elType) {
    const innerType = (elType as { type: unknown }).type;
    if (typeof innerType === 'function') {
      const rendered = (innerType as (p: Record<string, unknown>) => React.ReactNode)(props);
      return serializeSvgNodeToXml(rendered, isRoot);
    }
  }

  // Functional component (no hooks)
  if (typeof elType === 'function') {
    const rendered = (elType as (p: Record<string, unknown>) => React.ReactNode)(props);
    return serializeSvgNodeToXml(rendered, isRoot);
  }

  if (typeof elType !== 'string') {
    return '';
  }

  const tag = elType;
  let attrStr = '';
  let hasXmlns = false;

  for (const [rawKey, rawVal] of Object.entries(props)) {
    if (SKIP_JSX_PROPS.has(rawKey)) continue;
    if (rawVal === undefined || rawVal === null || rawVal === false) continue;
    if (typeof rawVal === 'function' || typeof rawVal === 'object') continue;
    if (typeof rawVal === 'number' && Number.isNaN(rawVal)) continue;

    const attrName = toSvgAttrName(rawKey);
    if (attrName === 'xmlns') hasXmlns = true;
    const attrVal = rawVal === true ? 'true' : String(rawVal);
    attrStr += ` ${attrName}="${escapeXmlAttr(attrVal)}"`;
  }

  if (tag === 'svg' && !hasXmlns) {
    attrStr = ` xmlns="http://www.w3.org/2000/svg"${attrStr}`;
  }

  const childrenXml = serializeSvgNodeToXml(props.children as React.ReactNode, false);
  if (!childrenXml) {
    return `<${tag}${attrStr} />`;
  }
  return `<${tag}${attrStr}>${childrenXml}</${tag}>`;
}

export function getOrBuildSvgDataUri(
  cacheKey: string,
  buildSvg: () => React.ReactElement
): string {
  const existing = svgDataUriCache.get(cacheKey);
  if (existing !== undefined) {
    return existing;
  }

  const markup = serializeSvgNodeToXml(buildSvg(), true);
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;

  if (svgDataUriCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = svgDataUriCache.keys().next().value;
    if (oldestKey !== undefined) {
      svgDataUriCache.delete(oldestKey);
    }
  }
  svgDataUriCache.set(cacheKey, uri);
  return uri;
}

export interface SvgBitmapImgProps {
  cacheKey: string;
  buildSvg: () => React.ReactElement;
  width: number;
  height: number;
  className?: string;
  style?: React.CSSProperties;
}

export const SvgBitmapImg: React.FC<SvgBitmapImgProps> = React.memo(({
  cacheKey,
  buildSvg,
  width,
  height,
  className = '',
  style,
}) => {
  const src = getOrBuildSvgDataUri(cacheKey, buildSvg);
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      loading="eager"
      decoding="sync"
      draggable={false}
      className={className}
      style={style}
    />
  );
});
SvgBitmapImg.displayName = 'SvgBitmapImg';
