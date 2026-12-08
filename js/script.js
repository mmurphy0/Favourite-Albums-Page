var img_index = 0

const whatsthestorymorningglory_images = ["../assets/images/whatsthestorymorningglory.jpg", "../assets/images/whatsthestorymorningglory-back.jpg"]

const definitelymaybe_images = ["../assets/images/definitelymaybe.jpg","../assets/images/definitelymaybe-back.jpg"]


function next(images, image) {
    img_index++;
    if (img_index >= images.length){
        img_index = 0;
    }
    image.src=images[img_index];
}