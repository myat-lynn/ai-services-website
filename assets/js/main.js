$(function () {
  // --- Active nav link highlighting ---
  var path = window.location.pathname.split('/').pop() || 'index.html';
  $('#navbar .nav-link').each(function () {
    var href = $(this).attr('href').split('/').pop();
    if (href === path) {
      $(this)
        .addClass('text-white border-b-2 border-indigo-500 pb-1')
        .removeClass('text-slate-300');
    }
  });
  $('#mobile-menu .nav-link').each(function () {
    var href = $(this).attr('href').split('/').pop();
    if (href === path) {
      $(this)
        .addClass('text-white border-l-2 border-indigo-500 pl-3')
        .removeClass('text-slate-300');
    }
  });

  // --- Mobile menu toggle ---
  $('#menu-toggle').on('click', function () {
    $('#mobile-menu').toggleClass('hidden');
  });

  // --- Navbar shadow on scroll ---
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 10) {
      $('#navbar').addClass('bg-slate-900/95 backdrop-blur shadow-lg');
    } else {
      $('#navbar').removeClass('bg-slate-900/95 backdrop-blur shadow-lg');
    }
  });

  // --- Scroll-to-top button ---
  var $scrollBtn = $('#scroll-top');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) {
      $scrollBtn.addClass('visible');
    } else {
      $scrollBtn.removeClass('visible');
    }
  });
  $scrollBtn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  // --- Smooth scroll for anchor links ---
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    var target = $($(this).attr('href'));
    if (target.length) {
      $('html, body').animate({ scrollTop: target.offset().top - 64 }, 600);
    }
  });
});
