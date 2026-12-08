var img_index = 0

// image arrays
const whatsthestorymorningglory_images = ["../Assets/Images/whatsthestorymorningglory.jpg", "../Assets/Images/whatsthestorymorningglory-back.jpg"]

const definitelymaybe_images = ["../Assets/Images/definitelymaybe.jpg","../Assets/Images/definitelymaybe-back.jpg"]

const beherenow_images = ["../Assets/Images/beherenow.jpg", "../Assets/Images/beherenow-back.jpg"]

// function
function next(images, image) {
    img_index++;
    if (img_index >= images.length){
        img_index = 0;
    }
    image.src=images[img_index];
}