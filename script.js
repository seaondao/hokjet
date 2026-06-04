// Intersection Observer for product section entrance
const productCopy = document.querySelector('.product__copy');
const productImage = document.querySelector('.product__image-wrap');

if (productCopy && productImage) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(productCopy);
  observer.observe(productImage);
}
