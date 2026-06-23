$( document ).ready(function() {

	$(".datepicker").each(function() {
	    var $input = $(this);

	    $input.datepicker({
			dateFormat: "dd'_'mm'_'yy",
			showOn: "button",
			buttonImage: "img/calendar.svg",
			buttonImageOnly: true,
			buttonText: "Select date",
			showOtherMonths: true,
      		selectOtherMonths: true,
      		beforeShowDay: function(date) {
		        var day = date.getDay();
		        if (day === 0) {
		          return [true, "sunday-highlight",""];
		        }
		        return [true, "", ""];
		      }
	    });

	    $input.inputmask({
			mask: "99_99_9999",
			placeholder: "_",
			showMaskOnHover: false,
			showMaskOnFocus: true
	    });
	  });

	    $(document).on("click", ".btn-clear-date", function() {
	    var $clearBtn = $(this);
	    var $wrapper = $clearBtn.closest(".header-date-input");
	    var $input = $wrapper.find(".datepicker");

	    $input.datepicker("setDate", null);
	    $input.val("");
	  });


	  $('.blog-view').on('click', function() {
	    $('.blog-view').removeClass('active');
	    $(this).addClass('active');

	    if ($(this).hasClass('tiles')) {
	      $('.blog-list-cont').addClass('tiles');
	    } else {
	      $('.blog-list-cont').removeClass('tiles');
	    }
	  });

});