/* eslint-disable */
define([
  'jquery',
  'Magento_Ui/js/modal/modal'
], function ($, modal) {
  'use strict';

  var getFilterTitles = document.querySelectorAll('.filter-options-title');

  [].forEach.call(getFilterTitles, function(filterTitle) {

    filterTitle.addEventListener('click', function(){
      var getAdjacentContent = filterTitle.nextElementSibling;

      if (getAdjacentContent.classList.contains('filter-open')) {
        getAdjacentContent.classList.remove('filter-open');
        filterTitle.classList.remove('filter-open');
      } else {
        getAdjacentContent.classList.add('filter-open');
        filterTitle.classList.add('filter-open');
      }
    })
  });

});
/* eslint-enable */