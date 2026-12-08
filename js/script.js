var img_index = 0

const whatsthestorymorningglory_images = ["../Assets/Images/whatsthestorymorningglory.jpg", "../Assets/Images/whatsthestorymorningglory-back.jpg"]

const definitelymaybe_images = ["../Assets/Images/definitelymaybe.jpg","../Assets/Images/definitelymaybe-back.jpg"]


function next(images, image) {
    img_index++;
    if (img_index >= images.length){
        img_index = 0;
    }
    image.src=images[img_index];
}