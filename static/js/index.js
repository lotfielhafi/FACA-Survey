window.HELP_IMPROVE_VIDEOJS = false;


$(document).ready(function() {
    // Options of every carousel of the page

    var options = {
			slidesToScroll: 1,
			slidesToShow: 1,
			loop: true,
			infinite: true,
			autoplay: true,
			autoplaySpeed: 5000,
    }

		// Initialize every element with the `carousel` class
    var carousels = bulmaCarousel.attach('.carousel', options);
	
    bulmaSlider.attach();

})
