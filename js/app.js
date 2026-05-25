const track = document.querySelector('.screen--4__options');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let index = 0;
const totalCards = document.querySelectorAll('.slide').length;

function getCardsVisible() {
  if (window.innerWidth < 1440) {
    return 1; // На мобильных — 1 слайд
  } else {
    return 3; // На десктопе — 3 слайда
  }
}

let cardsVisible = getCardsVisible();


nextBtn.addEventListener('click', () => {
  if (index < totalCards - cardsVisible) {
    index++;
    updateSlider();
    updateButtonStates2();
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    updateSlider();
    updateButtonStates2();
  }
});

function updateSlider() {
  const step = 100 / cardsVisible;
  track.style.transform = `translateX(calc(-${index * step}% - ${index * 6.5}px))`;
}

function updateButtonStates2() {
  nextBtn.disabled = index >= totalCards - cardsVisible;
  prevBtn.disabled = index <= 0;
}

window.addEventListener('resize', () => {
  const newCardsVisible = getCardsVisible();
  if (newCardsVisible !== cardsVisible) {
    cardsVisible = newCardsVisible;
    // Сбрасываем индекс, если он выходит за пределы нового диапазона
    if (index > totalCards - cardsVisible) {
      index = Math.max(0, totalCards - cardsVisible);
    }
    updateSlider();
  }
  updateButtonStates2();
});

updateButtonStates2();











const track2 = document.querySelector('.screen--5__reviews');
const nextBtn2 = document.querySelector('.next2');
const prevBtn2 = document.querySelector('.prev2');
let index2 = 0;
const totalCards2 = document.querySelectorAll('.screen--5__reviews__card').length;


function getCardsVisible2() {
  if (window.innerWidth < 1440) {
    return 1; // На мобильных — 1 слайд
  } else {
    return 2; // На десктопе — 3 слайда
  }
}

let cardsVisible2 = getCardsVisible2();


function getCardWidthWithGap() {
  const containerWidth = track2.offsetWidth;
  const cardWidth = (containerWidth / 2) - 500;
  return cardWidth + 500;
}

nextBtn2.addEventListener('click', () => {
  if (index2 < totalCards2 - cardsVisible2) {
    index2++;
    updateSlider2();
    updateButtonStates();
  }
});

prevBtn2.addEventListener('click', () => {
  if (index2 > 0) {
    index2--;
    updateSlider2();
    updateButtonStates();
  }
});

function updateSlider2() {
  const containerWidth = track2.offsetWidth;
  const cardWidth = (containerWidth / 2);
  const offset = index2 * (cardWidth);
  if (window.innerWidth < 195) {
    track2.style.transform = `translateX(-${offset * 10.5}px)`;
  } else {
    if (window.innerWidth < 230) {
      track2.style.transform = `translateX(-${offset * 9.6}px)`; 
    } else {
      if (window.innerWidth < 260) {
        track2.style.transform = `translateX(-${offset * 8.5}px)`; 
      } else {
        if (window.innerWidth < 280) {
          track2.style.transform = `translateX(-${offset * 7.9}px)`; 
        } else {
          if (window.innerWidth < 320) {
            track2.style.transform = `translateX(-${offset * 7.3}px)`; 
          } else {
            if (window.innerWidth < 380) {
              track2.style.transform = `translateX(-${offset * 6.3}px)`;
            } else {
              if (window.innerWidth < 420) {
                track2.style.transform = `translateX(-${offset * 6}px)`; 
              } else {
                if (window.innerWidth < 470) {
                  track2.style.transform = `translateX(-${offset * 5.6}px)`; 
                } else {
                  if (window.innerWidth < 520) {
                    track2.style.transform = `translateX(-${offset * 6.55}px)`; 
                  } else {
                    if (window.innerWidth < 620) {
                      track2.style.transform = `translateX(-${offset * 6.2}px)`; 
                    } else {
                      if (window.innerWidth < 700) {
                        track2.style.transform = `translateX(-${offset * 4.9}px)`; 
                      } else {
                        if (window.innerWidth < 800) {
                          track2.style.transform = `translateX(-${offset * 4.55}px)`;/*доделать ^^^^*/
                        } else {
                          if (window.innerWidth < 900) {
                            track2.style.transform = `translateX(-${offset * 4.3}px)`; 
                          } else {
                            if (window.innerWidth < 1000) {
                              track2.style.transform = `translateX(-${offset * 4.0}px)`; 
                            } else {
                              if (window.innerWidth < 1100) {
                                track2.style.transform = `translateX(-${offset * 3.85}px)`; 
                              } else {
                                if (window.innerWidth < 1200) {
                                  track2.style.transform = `translateX(-${offset * 3.7}px)`; 
                                } else {
                                  if (window.innerWidth < 1290) {
                                    track2.style.transform = `translateX(-${offset * 3.5}px)`; 
                                  } else {
                                    if (window.innerWidth < 1440) {
                                      track2.style.transform = `translateX(-${offset * 3.4}px)`; 
                                    } else {
                                      track2.style.transform = `translateX(-${offset}px)`;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } 
    }
  } 
}

function updateButtonStates() {
  nextBtn2.disabled = index2 >= totalCards2 - cardsVisible2;
  prevBtn2.disabled = index2 <= 0;
}

window.addEventListener('resize', () => {
  const newCardsVisible2 = getCardsVisible2();
  if (newCardsVisible2 !== cardsVisible2) {
    cardsVisible2 = newCardsVisible2;
    // Корректируем индекс, если он выходит за пределы нового диапазона
    if (index2 > totalCards2 - cardsVisible2) {
      index2 = Math.max(0, totalCards2 - cardsVisible2);
    }
    updateSlider2();
  }
  updateButtonStates2();
});

updateButtonStates();


document.addEventListener('DOMContentLoaded', function() {
  const burger = document.getElementById('burger');
  const header = document.getElementById('header');
  burger.addEventListener('click', function() {
    burger.classList.toggle('active')
    header.classList.toggle('active')
  })
});
