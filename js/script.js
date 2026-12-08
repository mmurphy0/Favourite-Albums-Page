var img_index = 0

const whatsthestorymorningglory_images = ["../Assets/images/whatsthestorymorningglory.jpg", "../Assets/images/whatsthestorymorningglory-back.jpg"]

const definitelymaybe_images = ["../Assets/images/definitelymaybe.jpg","../Assets/images/definitelymaybe-back.jpg"]


function next(images, image) {
    img_index++;
    if (img_index >= images.length){
        img_index = 0;
    }
    image.src=images[img_index];
}