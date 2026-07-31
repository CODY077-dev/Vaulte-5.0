// Scale embedded design previews to fit their column, keeping aspect.
function fitPreviews(){
  document.querySelectorAll('.prev').forEach(box => {
    const f = box.querySelector('iframe');
    if (!f) return;
    const w = +f.getAttribute('width'), h = +f.getAttribute('height');
    const s = Math.min(1, box.clientWidth / w);
    f.style.transform = 'scale(' + s + ')';
    box.style.height = Math.round(h * s) + 'px';
  });
}
window.addEventListener('resize', fitPreviews);
window.addEventListener('load', fitPreviews);
document.addEventListener('DOMContentLoaded', fitPreviews);
