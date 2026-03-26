require([
  'jquery'
], function ($) {
  $(function() {
      $('body').on('click', '.js-product-config-btn', function() {
        $(this).closest('.product-config').toggleClass('active')
      });
  });
});
