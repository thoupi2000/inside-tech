export function drawPanorama(context, source, width, height) {
  const { naturalWidth, naturalHeight } = source;
  const scale = Math.min(width / naturalWidth, height / naturalHeight);
  const drawnWidth = Math.round(naturalWidth * scale);
  const drawnHeight = Math.round(naturalHeight * scale);
  const left = Math.floor((width - drawnWidth) / 2);
  const top = Math.floor((height - drawnHeight) / 2);
  const right = left + drawnWidth;
  const bottom = top + drawnHeight;

  // Continue the outermost pixels where ultrawide aspect ratios differ slightly.
  if (drawnWidth < width) {
    if (left) context.drawImage(source, 0, 0, 1, naturalHeight, 0, 0, left, height);
    context.drawImage(source, naturalWidth - 1, 0, 1, naturalHeight, right, 0, width - right, height);
  }
  if (drawnHeight < height) {
    if (top) context.drawImage(source, 0, 0, naturalWidth, 1, 0, 0, width, top);
    context.drawImage(source, 0, naturalHeight - 1, naturalWidth, 1, 0, bottom, width, height - bottom);
  }
  context.drawImage(source, left, top, drawnWidth, drawnHeight);
}
