localStorage 
if(localStorage.getItem("sectionUsed") === "true"){
    $("#sicPresent").hide();
}

setTimeout(function(){
Swal.fire({
    title: "Present",
    text: "Don't forget that you get a free gift with your first order.",
    imageUrl: "./image/offer.jpg",
    imageWidth: 400,
    imageHeight: 400,
    imageAlt: "Custom image",
    timer: 5500
});
}, 10000);
setTimeout(function(){
        Swal.fire({
            title: "Present",
            text: "Don't forget your gift here on the page.",
            imageUrl: "./image/offer.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
}, 15000);

$('#tog').click(function(){
    $('#board').toggle(250);
})

$('#present').click(function(){
    $('#geng').show(250);
    $('#sicPresent').hide(250)
    localStorage.setItem("sectionUsed", "true");
})

$('#hideGing').click(function(){
    $('#geng').hide(250)
})

$('#get').click(function(){
    GiftName = $('#inp').val()

    if(GiftName == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Enter your Name!",
        });
    }else{
        $('#name').html(GiftName)
        $('#presentForYou').show()
        Swal.fire({
            title: "Present",
            text: "The gift has been added to the cart to be withdrawn with the first invoice.",
            imageUrl: "./image/shopping.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
    }
})

$('#man').click(function(){
    $('#gengPresentMan').show(250)
})

$('#hidegengPresentMan').click(function(){
    $('#gengPresentMan').hide(250)
})

// --------------------------------------------------------------------

$('#get2').click(function(){
    GiftName2 = $('#inp2').val()

    if(GiftName2 == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Enter your Name!",
        });
    }else{
        $('#name2').html(GiftName2)
        $('#presentForYou2').show(250)
        Swal.fire({
            title: "Present",
            text: "The gift has been added to the cart to be withdrawn with the first invoice.",
            imageUrl: "./image/shopping.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
    }
})

$('#woman').click(function(){
    $('#gengPresentWoman').show(250)
})

$('#hidegengPresentWoman').click(function(){
    $('#gengPresentWoman').hide(250)
})


// --------------------------------------------------------------------

$('#get3').click(function(){
    GiftName3 = $('#inp3').val()

    if(GiftName3 == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Enter your Name!",
        });
    }else{
        $('#name3').html(GiftName3)
        $('#presentForYou3').show(250)
        Swal.fire({
            title: "Present",
            text: "The gift has been added to the cart to be withdrawn with the first invoice.",
            imageUrl: "./image/shopping.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
    }
})

$('#boy').click(function(){
    $('#gengPresentBoy').show(250)
})

$('#hidegengPresentBoy').click(function(){
    $('#gengPresentBoy').hide(250)
})

// --------------------------------------------------------------------

$('#get4').click(function(){
    GiftName4 = $('#inp4').val()

    if(GiftName4 == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Enter your Name!",
        });
    }else{
        $('#name4').html(GiftName4)
        $('#presentForYou4').show(250)
        Swal.fire({
            title: "Present",
            text: "The gift has been added to the cart to be withdrawn with the first invoice.",
            imageUrl: "./image/shopping.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
    }
})

$('#girl').click(function(){
    $('#gengPresentGirl').show(250)
})

$('#hidegengPresentGirl').click(function(){
    $('#gengPresentGirl').hide(250)
})

// --------------------------------------------------------

counter = 0

$(".buy1").click(function(){
    counter += 1

    $('#acount').html(counter)

    if(counter === 5){
        $("#part1").addClass("pointer-events-none select-none opacity-50");
        Swal.fire({
        title: "Finished",
        text: "The 10% discount offer is over , Offer available after 24 hours from now.",
        imageUrl: "./image/finished.jpg",
        imageWidth: 400,
        imageHeight: 400,
        imageAlt: "Custom image",
        timer: 5500
        });

        setTimeout(() => {
        $("#part1").removeClass("pointer-events-none select-none opacity-50");
        counter = 0 ;
        }, 86400000);
    }
})

// ----------------------------------------------------------------------------------------------------

counter2 = 0

$('.buy2').click(function(){
    counter2 += 1

    $('#acount2').html(counter2)
    if(counter2 === 5){
        $("#part2").removeClass("pointer-events-none select-none opacity-50");
        Swal.fire({
            title: "Open",
            text: "50% discount offer is now available.",
            imageUrl: "./image/50.png",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
        counter2 = 0
    }
})

// -------------------------------------------------------------------------------------------------------

counter3 = 0

$('.buy3').click(function(){
    counter3 += 1

    $('#acount3').html(counter3)

    $('#acount3').html(counter3)
    if(counter3 === 1){
        $("#part2").addClass("pointer-events-none select-none opacity-50");
        Swal.fire({
            title: "Closed",
            text: "50% discount offer is not available now.",
            imageUrl: "./image/finished.jpg",
            imageWidth: 400,
            imageHeight: 400,
            imageAlt: "Custom image",
            timer: 5500
        });
        counter3 = 0
    }
})

// ---------------------------------------------------------------------------------------------------------

$('.top-one').owlCarousel({
    items: 4 ,
    nav : true ,
    navText: [
    '<span class="w-[50px] h-[50px] text-black"><i class="fa-solid fa-play w-[50px] h-[50px] text-black rotate-180"></i></span>',
    '<span class="w-[50px] h-[50px] text-black"><i class="fa-solid fa-play w-[50px] h-[50px] text-black"></i></span>'
    ],
    autoplay: true,      
    autoplayTimeout: 5000,
    loop : true ,
    responsive:{
        0:{     
        items:1
        },
        640:{  
        items:2
        },
        1024:{  
        items:3
        },
        1280:{  
        items:4
        }
    }
})

// -------------------------------------------------------------------------------------------------------------------------

$('#showInfo').click(function(){
    $(this).toggleClass("rotate");
    $('#MyInfo').slideToggle(250)
})

$('#showInfo2').click(function(){
    $(this).toggleClass("rotate");
    $('#InfoProg').slideToggle(250)
})

