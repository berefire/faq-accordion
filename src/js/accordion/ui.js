function waitForTransitionEnd(element) {
  return Promise.allSettled( element.getAnimations().map(animation => animation.finished) );
}

export async function openAccordion(details) {
  const content = details.querySelector(".faq-answer");

  details.dataset.state = "opening" ;
  details.open = true

  content.style.blockSize = `${content.scrollHeight}px`;
  content.style.opacity = "1";

  await waitForTransitionEnd(content);

  if(details.dataset.state === "opening") {
    content.style.blockSize = "auto";
    details.dataset.state = "open";
  }
}

export async function closeAccordion(details) {
  const content = details.querySelector(".faq-answer");
  details.dataset.state = "closing";

  content.style.blockSize = `${content.scrollHeight}px`;
  void content.offsetHeight;

  content.style.blockSize = "0px";
  content.style.opacity = "0";

  await waitForTransitionEnd(content);

  if(details.dataset.state === "closing") {
    details.open = false;
    details.dataset.state = "closed";
  }
}
