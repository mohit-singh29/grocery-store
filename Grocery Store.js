    var slider = document.getElementById("slider");
    function slideRight() {
        slider.scrollLeft +=300;
    }
    function slideLeft() {
        slider.scrollLeft -=300;
    }


    var slider = document.getElementById("slider");
    function slideRight2() {
        var slider2 = document.getElementById("slider2");
        if (slider2) slider2.scrollLeft += 300;
    }
    function slideLeft2() {
        var slider2 = document.getElementById("slider2");
        if (slider2) slider2.scrollLeft -= 300;
    }


    var slider3 = document.getElementById("slider3");
    function slideRight3() {
        slider3.scrollLeft += slider3.clientWidth;
    }
    function slideLeft3() {
        slider3.scrollLeft -= slider3.clientWidth;
    }