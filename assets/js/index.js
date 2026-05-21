
const header = document.querySelector("header");
window.addEventListener("scroll", function () {
  const headerTop = document.querySelector("header");
  if (window.scrollY > 0) {
    headerTop.classList.add("moved");
  } else {
    headerTop.classList.remove("moved");
  }
});






document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".animate-item");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const index = [...items].indexOf(entry.target);
        entry.target.style.transitionDelay = `${0.15}s`;
        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }),
    { threshold: 0.1 }
  );

  items.forEach((item) => observer.observe(item));
});



document.addEventListener("DOMContentLoaded", () => {
  const animatedItems = document.querySelectorAll(
    ".fade-left, .fade-right, .fade-top, .fade-bottom"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
        
        }
      });
    },
    {
      threshold: 0.15, 
    }
  );

  animatedItems.forEach((item) => observer.observe(item));
});


$(function () {
  const faqItems = $('.faq-item');

  if (faqItems.length) {
    faqItems.each(function () {
      const item = $(this);
      const subBlock = item.find('.faq-sub-block');

      if (item.hasClass('active')) {
        subBlock.show();
      } else {
        subBlock.hide();
      }
    });

    faqItems.on('click', function () {
      const currentItem = $(this);
      const currentSubBlock = currentItem.find('.faq-sub-block');

      faqItems.not(currentItem).removeClass('active');
      faqItems.not(currentItem).find('.faq-sub-block').slideUp(300);

      currentItem.toggleClass('active');
      currentSubBlock.slideToggle(300);
    });
  }
});


const selectWrappers = document.querySelectorAll('.c-select-wrapper');

if (selectWrappers.length) {
    selectWrappers.forEach((selectWrapper) => {
        const selectHeader = selectWrapper.querySelector('.c-select-header');
        const selectHeaderText = selectWrapper.querySelector('.c-select-header p');
        const selectOptions = selectWrapper.querySelectorAll('.c-select-sub li');

        if (!selectHeader || !selectHeaderText || !selectOptions.length) return;

        selectHeader.addEventListener('click', (e) => {
            e.stopPropagation();

            selectWrappers.forEach((item) => {
                if (item !== selectWrapper) {
                    item.classList.remove('active');
                }
            });

            selectWrapper.classList.toggle('active');
        });

        selectOptions.forEach((option) => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();

                selectHeaderText.textContent = option.textContent.trim();

                selectOptions.forEach((item) => {
                    item.classList.remove('active');
                });

                option.classList.add('active');
                selectWrapper.classList.remove('active');
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.c-select-wrapper')) {
            selectWrappers.forEach((selectWrapper) => {
                selectWrapper.classList.remove('active');
            });
        }
    });
}


const dateWrappers = document.querySelectorAll('.c-date-wrapper');

if (dateWrappers.length) {
    dateWrappers.forEach((dateWrapper) => {
        const dateHeader = dateWrapper.querySelector('.c-date-header');
        const dateInput = dateWrapper.querySelector('.c-date-input');
        const dateText = dateWrapper.querySelector('.c-date-header p');

        if (!dateHeader || !dateInput || !dateText) return;

        const calendar = flatpickr(dateInput, {
            locale: 'ru',
            dateFormat: 'Y-m-d',
            altInput: false,
            minDate: 'today',
            disableMobile: true,

            onOpen: () => {
                dateWrapper.classList.add('active');
            },

            onClose: () => {
                dateWrapper.classList.remove('active');
            },

            onChange: (selectedDates, dateStr, instance) => {
                if (!selectedDates.length) return;

                const formattedDate = instance.formatDate(selectedDates[0], 'd.m.Y');

                dateText.textContent = formattedDate;
                dateWrapper.classList.add('selected');
            },
        });

        dateHeader.addEventListener('click', (e) => {
            e.stopPropagation();

            if (dateWrapper.classList.contains('active')) {
                calendar.close();
            } else {
                calendar.open();
            }
        });
    });
}

const carRunningItems = document.querySelectorAll('.car-running');

if (carRunningItems.length) {
    carRunningItems.forEach((item) => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
}

const checkboxWrappers = document.querySelectorAll('.c-checkbox-wrapper');

if (checkboxWrappers.length) {
    checkboxWrappers.forEach((checkboxWrapper) => {
        checkboxWrapper.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;

            checkboxWrapper.classList.toggle('active');
        });
    });
}



const subMenuParents = document.querySelectorAll('.sub-menu-parent');

const isHoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (subMenuParents.length) {
  subMenuParents.forEach((parent) => {
    const link = parent.querySelector('.header-menu-link');
    const subMenu = parent.querySelector('.sub-menu-list');

    if (!link || !subMenu) return;

    link.addEventListener('click', (e) => {
      if (isHoverDevice) return;

      e.preventDefault();
      e.stopPropagation();

      subMenuParents.forEach((item) => {
        if (item !== parent) {
          item.classList.remove('active');
        }
      });

      parent.classList.toggle('active');
    });

    subMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  document.addEventListener('click', () => {
    if (isHoverDevice) return;

    subMenuParents.forEach((parent) => {
      parent.classList.remove('active');
    });
  });
}

let reviewsMasonry;

const reviewsGrid = document.querySelector('.reviews-grid');

if (reviewsGrid) {
  reviewsMasonry = new Masonry(reviewsGrid, {
    itemSelector: '.review-card',
    percentPosition: true,
    transitionDuration: '0.3s',
    gutter: 4,
  });

  window.addEventListener('load', () => {
    reviewsMasonry.layout();
  });

  window.addEventListener('resize', () => {
    reviewsMasonry.layout();
  });
}

const reviewTexts = document.querySelectorAll('.review-author-text');

if (reviewTexts.length) {
  reviewTexts.forEach((text) => {
    const card = text.closest('.review-card');
    const button = card?.querySelector('.read-full');

    if (!card || !button) return;

    const fullText = text.textContent.trim();
    const maxLength = 180;

    if (fullText.length <= maxLength) {
      button.style.display = 'none';
      return;
    }

    const shortText = fullText.slice(0, maxLength).trim() + '...';

    text.dataset.fullText = fullText;
    text.dataset.shortText = shortText;

    text.textContent = shortText;
    button.textContent = 'Читать полностью';

    button.addEventListener('click', () => {
      const isOpen = card.classList.contains('active');

      if (isOpen) {
        text.textContent = text.dataset.shortText;
        button.textContent = 'Читать полностью';
        card.classList.remove('active');
      } else {
        text.textContent = text.dataset.fullText;
        button.textContent = 'Читать меньше';
        card.classList.add('active');
      }

      if (reviewsMasonry) {
        requestAnimationFrame(() => {
          reviewsMasonry.layout();

          setTimeout(() => {
            reviewsMasonry.layout();
          }, 300);
        });
      }
    });
  });
}



const modalOpenButtons = document.querySelectorAll('.js-modal-open');
const modalWrappers = document.querySelectorAll('.modal-wrapper');

let currentCityButton = null;

function openModal(modal) {
  if (!modal) return;

  closeAllModals();

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;

  modal.classList.remove('active');

  const hasActiveModal = document.querySelector('.modal-wrapper.active');

  if (!hasActiveModal) {
    document.body.style.overflow = '';
  }
}

function closeAllModals() {
  modalWrappers.forEach((modal) => {
    modal.classList.remove('active');
  });

  document.body.style.overflow = '';
}

if (modalOpenButtons.length && modalWrappers.length) {
  modalOpenButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const modalClass = button.dataset.modal;
      const modal = document.querySelector(`.${modalClass}`);

      if (button.classList.contains('js-city-select-open')) {
        currentCityButton = button;
      }

      openModal(modal);
    });
  });

  modalWrappers.forEach((modal) => {
    const modalBody = modal.querySelector('.request-call-body, .select-city-body');
    const closeBtn = modal.querySelector('.icon-close');

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal(modal);
      });
    }

    modal.addEventListener('click', () => {
      closeModal(modal);
    });

    if (modalBody) {
      modalBody.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}



const selectCityModal = document.querySelector('.select-city-modal');

if (selectCityModal) {
  const cityItems = selectCityModal.querySelectorAll('.select-city-item ul li');

  cityItems.forEach((cityItem) => {
    cityItem.addEventListener('click', () => {
      const selectedCity = cityItem.textContent.trim();

      cityItems.forEach((item) => {
        item.classList.remove('active');
      });

      cityItem.classList.add('active');

      if (currentCityButton) {
        const cityText = currentCityButton.querySelector('.your-city-tolls p');

        if (cityText) {
          cityText.textContent = selectedCity;
        }
      }

      closeModal(selectCityModal);
      currentCityButton = null;
    });
  });
}




const mobileMenu = document.querySelector('.header-mobile-menu');

if (mobileMenu) {
  const mainMenu = mobileMenu.querySelector('.mobile-menu-main');
  const submenuOpenButtons = mobileMenu.querySelectorAll('.mobile-submenu-open');
  const submenus = mobileMenu.querySelectorAll('.mobile-submenu');
  const backButtons = mobileMenu.querySelectorAll('.mobile-submenu-back');

  function closeAllSubmenus() {
    submenus.forEach((submenu) => {
      submenu.classList.remove('active');
    });
  }

  function showMainMenu() {
    closeAllSubmenus();

    if (mainMenu) {
      mainMenu.classList.add('active');
    }
  }

  function showSubmenu(submenuName) {
    const currentSubmenu = mobileMenu.querySelector(
      `[data-submenu-content="${submenuName}"]`
    );

    if (!currentSubmenu || !mainMenu) return;

    mainMenu.classList.remove('active');
    closeAllSubmenus();
    currentSubmenu.classList.add('active');
  }

  submenuOpenButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const submenuName = button.dataset.submenu;

      showSubmenu(submenuName);
    });
  });

  backButtons.forEach((button) => {
    button.addEventListener('click', () => {
      showMainMenu();
    });
  });
}


const burger = document.querySelector('.burger');
const headerMobileMenu = document.querySelector('.header-mobile-menu');

if (burger && headerMobileMenu) {
  function closeMobileMenu() {
    burger.classList.remove('active');
    headerMobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', (e) => {
    e.stopPropagation();

    burger.classList.toggle('active');
    headerMobileMenu.classList.toggle('active');

    if (headerMobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  headerMobileMenu.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.addEventListener('click', () => {
    if (headerMobileMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });
}


const mobileMenuLinks = document.querySelectorAll('.header-mobile-menu a');

if (burger && headerMobileMenu && mobileMenuLinks.length) {
  mobileMenuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      headerMobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}


const transportersText = document.querySelector('.page-first-text');
const transportersReadBtn = document.querySelector('.page-first-read-full');

if (transportersText && transportersReadBtn) {
  transportersReadBtn.addEventListener('click', () => {
    const isOpen = transportersText.classList.contains('active');

    if (isOpen) {
      transportersText.classList.remove('active');
      transportersReadBtn.textContent = 'Читать полностью';
    } else {
      transportersText.classList.add('active');
      transportersReadBtn.textContent = 'Скрыть';
    }
  });
}



const contactsMapBlock = document.querySelector('#contacts-map');

if (contactsMapBlock) {
  ymaps.ready(initContactsMap);

  function initContactsMap() {
    const markerCoords = [45.036572, 39.130048];

    const contactsMap = new ymaps.Map('contacts-map', {
      center: markerCoords,
      zoom: 16,
      controls: [],
    });

    contactsMap.behaviors.disable('scrollZoom');

    const markerLayout = ymaps.templateLayoutFactory.createClass(`
      <div class="custom-map-marker">
        <div class="custom-map-marker-dot"></div>
      </div>
    `);

    const placemark = new ymaps.Placemark(
      markerCoords,
      {},
      {
        iconLayout: markerLayout,
        iconShape: {
          type: 'Circle',
          coordinates: [22, 22],
          radius: 24,
        },
        iconOffset: [-22, -44],
      }
    );

    contactsMap.geoObjects.add(placemark);

    function setContactsMapPosition() {
      contactsMap.setCenter(markerCoords, 16);

      setTimeout(() => {
        const zoom = contactsMap.getZoom();
        const projection = contactsMap.options.get('projection');
        const globalPixelCenter = projection.toGlobalPixels(markerCoords, zoom);

        let offsetY = 0;

        if (window.innerWidth <= 576) {
          offsetY = 170;
        } else if (window.innerWidth <= 768) {
          offsetY = 140;
        } else if (window.innerWidth <= 992) {
          offsetY = 110;
        } else {
          offsetY = 80;
        }

        contactsMap.setGlobalPixelCenter([
          globalPixelCenter[0],
          globalPixelCenter[1] + offsetY,
        ]);
      }, 300);
    }

    setContactsMapPosition();

    window.addEventListener('resize', () => {
      setContactsMapPosition();
    });
  }
}





const routeMapBlock = document.querySelector('#route-map');

if (routeMapBlock) {
  ymaps.ready(initRouteMap);

  function initRouteMap() {
    const moscowCoords = [55.755864, 37.617698];
    const spbCoords = [59.93428, 30.335099];

    const routeMap = new ymaps.Map('route-map', {
      center: [57.4, 34.6],
      zoom: 6,
      controls: [],
    });

    routeMap.behaviors.disable('scrollZoom');

    const markerLayout = ymaps.templateLayoutFactory.createClass(`
      <div class="route-map-marker"></div>
    `);

    const moscowMarker = new ymaps.Placemark(
      moscowCoords,
      {},
      {
        iconLayout: markerLayout,
        iconOffset: [-17, -34],
      }
    );

    const spbMarker = new ymaps.Placemark(
      spbCoords,
      {},
      {
        iconLayout: markerLayout,
        iconOffset: [-17, -34],
      }
    );

    routeMap.geoObjects.add(moscowMarker);
    routeMap.geoObjects.add(spbMarker);

    const routeLine = new ymaps.Polyline(
      [
        moscowCoords,
        [56.2, 36.2],
        [56.9, 35.2],
        [57.6, 34.4],
        [58.2, 33.6],
        [58.8, 32.2],
        spbCoords,
      ],
      {},
      {
        strokeColor: '#FE6316',
        strokeWidth: 3,
        strokeOpacity: 1,
      }
    );

    routeMap.geoObjects.add(routeLine);

    function setRouteMapView() {
      routeMap.container.fitToViewport();

      if (window.innerWidth <= 576) {
        routeMap.setCenter([57.45, 34.1], 5, {
          duration: 0,
          checkZoomRange: false,
        });

        return;
      }

      if (window.innerWidth <= 768) {
        routeMap.setCenter([57.45, 34.1], 5, {
          duration: 0,
          checkZoomRange: false,
        });

        return;
      }

      routeMap.setBounds(routeLine.geometry.getBounds(), {
        checkZoomRange: true,
        zoomMargin: [80, 80, 80, 80],
      });
    }

    setRouteMapView();

    setTimeout(setRouteMapView, 300);
    setTimeout(setRouteMapView, 1000);

    window.addEventListener('resize', () => {
      setTimeout(setRouteMapView, 300);
    });
  }
}


const reviewsLoadGrid = document.querySelector('.reviews-grid');
const reviewsLoadCards = document.querySelectorAll('.reviews-grid .review-card');
const reviewsShowMoreBtn = document.querySelector('.reviews-show-more');

const firstVisibleCount = 8;
const showMoreCount = 16;

let visibleReviewsCount = firstVisibleCount;

function updateReviewsVisibility() {
  if (!reviewsLoadCards.length) return;

  reviewsLoadCards.forEach((card, index) => {
    if (index < visibleReviewsCount) {
      card.classList.remove('is-hidden');
    } else {
      card.classList.add('is-hidden');
    }
  });

  if (reviewsShowMoreBtn) {
    if (visibleReviewsCount >= reviewsLoadCards.length) {
      reviewsShowMoreBtn.style.display = 'none';
    } else {
      const remainingCount = reviewsLoadCards.length - visibleReviewsCount;
      const nextCount = Math.min(showMoreCount, remainingCount);

      reviewsShowMoreBtn.textContent = `Показать ещё ${nextCount}`;
      reviewsShowMoreBtn.style.display = '';
    }
  }

  if (typeof reviewsMasonry !== 'undefined' && reviewsMasonry) {
    setTimeout(() => {
      reviewsMasonry.reloadItems();
      reviewsMasonry.layout();
    }, 100);
  }
}

if (reviewsLoadGrid && reviewsLoadCards.length) {
  updateReviewsVisibility();

  if (reviewsShowMoreBtn) {
    reviewsShowMoreBtn.addEventListener('click', () => {
      visibleReviewsCount += showMoreCount;
      updateReviewsVisibility();
    });
  }
}