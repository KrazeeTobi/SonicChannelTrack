"use strict";

$(function() {
  const $html = $('html');
  const $window = $(window);

  const addLoadedClass = () => $html.addClass('is-loaded');

  function toggleTrailerModalScrollClass() {
    const isOverHeight = $('.yt-video').innerHeight() > $window.height();
    $html.toggleClass('is-youtube-overHeight', isOverHeight);
  }

  if ($('#yt-overlay').length && typeof youtubeData !== 'undefined') {
    const $tab = $('.yt-tab');
    const youtubeIdList = youtubeData.map(item => item.id);

    const tabItemsHtml = youtubeData.map((item, i) => `
      <li data-id="${item.id}" class="yt-tab__item${i === 0 ? ' is-active' : ''}">${item.title}</li>
    `).join('');

    $tab.html(tabItemsHtml);

    if (youtubeData.length <= 1) {
      $tab.hide();
    }

    $("#js-firstTrailer, .js-trailer").on('click', function(e) {
      e.preventDefault();
      const index = $(this).data('index') || 0;

      $html.addClass('is-fixed');
      $(this).youtube('open', index, youtubeIdList);

      $('.yt-tab__item').removeClass('is-active').eq(index).addClass('is-active');
      toggleTrailerModalScrollClass();
    });

    $("#yt-overlay").on('click', '.yt-close, .yt-bg, .yt-closeArea', function() {
      $html.removeClass('is-fixed').addClass('is-loaded');
      $('#yt-overlay').youtube('close', 0, youtubeIdList);
    });

    $tab.on('click', '.yt-tab__item', function() {
      const $this = $(this);
      if ($this.hasClass('is-active')) return;

      const index = $this.index();
      $('.yt-tab__item').removeClass('is-active');
      $this.addClass('is-active').youtube('open', index, youtubeIdList);
    });
  }

  if ($html.data('trailer-autoplay')) {
    $('#js-firstTrailer').trigger('click');
  } else {
    $('.js-firstView').imagesLoaded({ background: false }, addLoadedClass);
  }

  $('.js-toggle-share').on('click', function() {
    $('#js-toggleShare').toggleClass('is-active');
  });

  $('.js-inviewOnce').on('inview', function() {
    $(this).addClass('is-inview');
  });

  $('.js-inview').on('inview', function(event, isInView) {
    $(this).toggleClass('is-inview', isInView);
  });

  $('.c-inviewPos__point').on('inview', function() {
    $(this).parent('.c-inviewPos').addClass('is-inview');
  });

  $window.on('scroll', function() {
    const scrollTrigger = $window.scrollTop() + ($window.height() / 2);

    $('.css_slide').each(function() {
      if (scrollTrigger > $(this).offset().top) {
        $(this).addClass('is_loaded');
      }
    });
  });

  $window.on('load resize', toggleTrailerModalScrollClass);

  $('a[href*="#"]').on('click', function(e) {
    const target = this.hash;
    if (!target) return;

    const $target = $(target);
    if (!$target.length) return;

    e.preventDefault();
    const headerHeight = $('.header').outerHeight() || 0;
    const position = $target.offset().top - (headerHeight ? headerHeight - 1 : 0);

    $('html, body').animate({ scrollTop: position }, 800, 'easeOutCubic');
  });
});