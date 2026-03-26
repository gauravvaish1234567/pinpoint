/* eslint-disable */
require(["jquery"], function ($) {
  $(function () {
    $("#quantity-subtract-button").on("click", function () {
      quantityChange("subtract");
    });
    $("#quantity-add-button").on("click", function () {
      quantityChange("add");
    });
  });

  quantityChange = (direction) => {
    direction === "add" ? $("#qty").get(0).value++ : $("#qty").get(0).value--; 
    if($("#qty").get(0).value <= 1){
        $("#quantity-subtract-button").addClass("disabled");
        $("#qty").get(0).value = 1;
    }else{
        $("#quantity-subtract-button").removeClass("disabled");
    }
  };
});
/* eslint-enable */