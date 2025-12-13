$(document).ready(function() {
  initializeSlideshow();
  initializeCourseModal();
  initializeContactForm();
  initializeLightbox();
});

function initializeSlideshow() {
  const $slideshowContainer = $('#slideshow-container');
  
  // Early return: Không xử lý nếu không tìm thấy container
  if ($slideshowContainer.length === 0) {
    return;
  }

  const $slides = $slideshowContainer.find('.slide');
  
  if ($slides.length === 0) {
    return;
  }

  let currentSlideIndex = 0;
  const slideIntervalTime = 5000; // 5 giây


  function displaySlide(index) {
    $slides.each(function(i) {
      if (i === index) {
        $(this).addClass('slide-active').removeClass('slide-inactive');
      } else {
        $(this).removeClass('slide-active').addClass('slide-inactive');
      }
    });
    currentSlideIndex = index;
  }

function moveToNextSlide() {
    const nextIndex = (currentSlideIndex + 1) % $slides.length;
    displaySlide(nextIndex);
  }

  // Tự động chuyển slide - setInterval chạy liên tục
  setInterval(moveToNextSlide, slideIntervalTime);
}

function initializeCourseModal() {
  // Chỉ tạo modal một lần duy nhất (nếu chưa tồn tại)
  if ($('#course-modal').length === 0) {
    const modalTemplate = `
      <div id="course-modal" class="course-modal" aria-hidden="true">
        <div class="course-modal-backdrop"></div>
        <div class="course-modal-dialog">
          <button class="course-modal-close" aria-label="Close course modal">
            <span class="material-symbols-outlined">close</span>
          </button>
          <div class="course-modal-media">
            <img id="course-modal-image" src="" alt="Course illustration" />
          </div>
          <div class="course-modal-content">
            <span class="course-pill" id="course-modal-level"></span>
            <h3 id="course-modal-title" style="margin-bottom: 0.25rem;"></h3>
            <div class="course-modal-meta">
              <div class="course-modal-meta-item">
                <span class="material-symbols-outlined" style="font-size: 18px;">schedule</span>
                <span id="course-modal-duration"></span>
              </div>
              <div class="course-modal-meta-item">
                <span class="material-symbols-outlined" style="font-size: 18px;">bar_chart</span>
                <span id="course-modal-level-text"></span>
              </div>
            </div>
            <p id="course-modal-description" style="line-height: 1.6;"></p>
            <div class="course-modal-actions">
              <a href="enroll.html" class="btn btn-primary">Đăng Ký Ngay</a>
              <a href="contact.html" class="btn btn-secondary">Liên Hệ</a>
            </div>
          </div>
        </div>
      </div>
    `;
    $('body').append(modalTemplate);
  }

  // Cache DOM elements - tránh query lại nhiều lần
  const $modal = $('#course-modal');
  const $image = $('#course-modal-image');
  const $title = $('#course-modal-title');
  const $description = $('#course-modal-description');
  const $levelPill = $('#course-modal-level');
  const $levelText = $('#course-modal-level-text');
  const $duration = $('#course-modal-duration');

  window.openCourseModal = function(data) {
    $title.text(data.title || '');
    $description.text(data.description || '');
    $levelPill.text(data.level || '');
    $levelText.text(data.level || '');
    $duration.text(data.duration || '');

    if (data.image) {
      $image.attr('src', data.image).attr('alt', data.title || 'Course');
    }

    $modal.addClass('active');
    $('body').addClass('modal-open'); // Ngăn scroll khi modal mở
    $modal.attr('aria-hidden', 'false');
  };

  // Đóng modal và reset trạng thái
  window.closeCourseModal = function() {
    $modal.removeClass('active');
    $('body').removeClass('modal-open');
    $modal.attr('aria-hidden', 'true');
  };

  $(document).off('click', '.course-card');
  $(document).on('click', '.course-card', function(e) {
    // Không mở modal nếu click vào link/button bên trong card
    if ($(e.target).closest('a, button').length) {
      return;
    }

    const $card = $(this);
    
    // Lấy dữ liệu từ data-* attributes trên HTML
    const courseData = {
      title: $card.data('title'),
      description: $card.data('description'),
      level: $card.data('level'),
      duration: $card.data('duration'),
      image: $card.data('image')
    };
    
    window.openCourseModal(courseData);
  });

  // Đóng modal khi click nút close hoặc backdrop
  $(document).on('click', '.course-modal-close, .course-modal-backdrop', function() {
    window.closeCourseModal();
  });
  
  // Đóng modal khi nhấn phím Escape
  $(document).on('keyup', function(e) {
    if (e.key === 'Escape') {
      window.closeCourseModal();
    }
  });
}

function initializeLightbox() {
  if ($('#lightbox-overlay').length === 0) {
    const lightboxTemplate = `
      <div id="lightbox-overlay" class="lightbox-overlay" aria-hidden="true">
        <div class="lightbox-content">
          <button class="lightbox-close" aria-label="Close image">
            <span class="material-symbols-outlined">close</span>
          </button>
          <img id="lightbox-image" src="" alt="Gallery preview" />
        </div>
      </div>
    `;
    $('body').append(lightboxTemplate);
  }

  const $overlay = $('#lightbox-overlay');
  const $image = $('#lightbox-image');
  const $close = $overlay.find('.lightbox-close');

  // Mở lightbox khi click vào ảnh có class .lightbox-trigger
  $(document).on('click', '.lightbox-trigger', function(e) {
    e.preventDefault();
    // Ưu tiên lấy ảnh full từ data-full, nếu không có thì dùng src
    const fullSrc = $(this).data('full') || $(this).attr('src');
    if (!fullSrc) return;

    $image.attr('src', fullSrc);
    $overlay.addClass('active');
    $('body').addClass('modal-open');
    $overlay.attr('aria-hidden', 'false');
  });

  function closeLightbox() {
    $overlay.removeClass('active');
    $('body').removeClass('modal-open');
    $overlay.attr('aria-hidden', 'true');
  }

  $close.on('click', closeLightbox);
  
  // Đóng khi click vào vùng tối (bên ngoài ảnh)
  $overlay.on('click', function(e) {
    if ($(e.target).is('#lightbox-overlay')) {
      closeLightbox();
    }
  });
  
  $(document).on('keyup', function(e) {
    if (e.key === 'Escape' && $overlay.hasClass('active')) {
      closeLightbox();
    }
  });
}

function initializeContactForm() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Form liên hệ
  $(document).on('submit', '#contact-form', function(e) {
    e.preventDefault(); // Ngăn form submit mặc định (reload trang)
    const $form = $(this);
    let valid = true;

    // Lấy và trim giá trị, dùng || '' để tránh null/undefined
    const name = ($('#contact-name').val() || '').trim();
    const email = ($('#contact-email').val() || '').trim();
    const message = ($('#contact-message').val() || '').trim();

    // Validate theo thứ tự ưu tiên (else if để dừng ở lỗi đầu tiên)
    if (!name) {
      alert('Vui lòng nhập họ tên.');
      valid = false;
    } else if (!email) {
      alert('Vui lòng nhập email.');
      valid = false;
    } else if (!emailRegex.test(email)) {
      alert('Email không hợp lệ.');
      valid = false;
    } else if (!message) {
      alert('Vui lòng nhập tin nhắn.');
      valid = false;
    }

    if (valid) {
      alert('Cảm ơn! Tin nhắn của bạn đã được gửi. Chúng tôi sẽ liên hệ lại sớm.');
      $form[0].reset(); // Reset form về trạng thái ban đầu
    }
  });

  // Form đăng ký khóa học
  $(document).on('submit', '#enrollment-form', function(e) {
    e.preventDefault();
    const $form = $(this);
    let valid = true;

    const fullname = ($('#fullname').val() || '').trim();
    const email = ($('#email-enroll').val() || '').trim();
    const phone = ($('#phone-enroll').val() || '').trim();
    const course = $('#course-select').val();
    const terms = $('input[name="terms"]').is(':checked'); // Kiểm tra checkbox

    if (!fullname) {
      alert('Vui lòng nhập họ tên.');
      valid = false;
    } else if (!email) {
      alert('Vui lòng nhập email.');
      valid = false;
    } else if (!emailRegex.test(email)) {
      alert('Email không hợp lệ.');
      valid = false;
    } else if (!phone) {
      alert('Vui lòng nhập số điện thoại.');
      valid = false;
    } else if (!course) {
      alert('Vui lòng chọn khóa học.');
      valid = false;
    } else if (!terms) {
      alert('Vui lòng đồng ý với điều khoản và điều kiện.');
      valid = false;
    }

    if (valid) {
      alert('Cảm ơn bạn đã đăng ký! Chúng tôi sẽ liên hệ lại trong vòng 24h.');
      $form[0].reset();
    }
  });
}
