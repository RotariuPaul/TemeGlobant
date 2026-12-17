document.getElementById('add-photo-btn').addEventListener('click',function(){
    let mOverlay=document.getElementById('modal-overlay');
    mOverlay.classList.remove('hidden');

})


function closeModal(){
    let closeM=document.getElementById('modal-overlay');
    closeM.classList.add('hidden');
    closeM.querySelectorAll('input').forEach(input => {
        input.value = '';
    });
}

document.getElementById('cancel-add-btn').addEventListener('click',closeModal);

document.getElementById('view-mode-select').addEventListener('change',function(){

    const gallery = document.getElementById('gallery');

    gallery.classList.remove('view-list', 'view-small', 'view-large');
    gallery.classList.add('view-' + this.value);

});

let photosMetadata=[];



let selectedPhotoId=null;

const emptyState=document.createElement('p');
emptyState.textContent='No photo selected';
document.getElementById('preview-panel').prepend(emptyState);

function updateEmptyState(){
    const isEmpty=selectedPhotoId==null;
    emptyState.style.display=isEmpty? '' : 'none';
    document.getElementById('preview-image-container').style.display=isEmpty ? 'none' : '';
    document.getElementById('preview-metadata').style.display=isEmpty ? 'none' : '';
}

updateEmptyState();

document.getElementById('confirm-add-btn').addEventListener('click',function(){

    const fileName=document.getElementById('input-file-name').value;
    const createdDate=document.getElementById('input-created-date').value;
    const location=document.getElementById('input-location').value;
    const file=document.getElementById('input-file').files[0];

    if(!fileName || !file)
    {
        alert("Enter file");
        return;
    }

    const filePath=URL.createObjectURL(file);
    const newPhoto={id:Date.now(),fileName:fileName,filePath:filePath,createdDate:createdDate,location:location}
    photosMetadata.unshift(newPhoto);

    const element=document.createElement('div');
    element.classList='photo-item';
    element.dataset.id=newPhoto.id

    const thumbnail=document.createElement('div');
    thumbnail.classList.add('photo-thumbnail');

    const img=document.createElement('img');
    img.src=newPhoto.filePath;
    img.alt=newPhoto.fileName;

    thumbnail.appendChild(img);

    const name=document.createElement('p');
    name.classList='photo-name';
    name.textContent=newPhoto.fileName;

    element.appendChild(thumbnail);
    element.appendChild(name);

    document.getElementById('gallery').prepend(element);
    closeModal();

});

document.getElementById('gallery').addEventListener('click',function(event){

    const item=event.target.closest('.photo-item');
    if(!item) return;

    const previous=this.querySelector('.photo-item.selected');
    if(previous) previous.classList.remove('selected');
    item.classList.add('selected');

    selectedPhotoId=Number(item.dataset.id);
    const photo=photosMetadata.find(p=>p.id===selectedPhotoId);
    if(!photo) return;

    document.getElementById('preview-image').src=photo.filePath;
    document.getElementById('preview-image').alt=photo.fileName;
    document.getElementById('meta-name').textContent=photo.fileName;
    document.getElementById('meta-date').textContent=photo.createdDate;
    document.getElementById('meta-location').textContent=photo.location;
    updateEmptyState();

});

document.getElementById('delete-photo-btn').addEventListener('click',function(){

    if(selectedPhotoId===null)
    {
        alert('no photo selected');
        return;
    }

    const index=photosMetadata.findIndex(p=>p.id===selectedPhotoId);
    if(index!==-1) photosMetadata.splice(index,1);

    const item=document.querySelector(`.photo-item[data-id="${selectedPhotoId}"]`);
    if(item) item.remove();

    selectedPhotoId=null;

    document.getElementById('preview-image').removeAttribute('src');
    document.getElementById('preview-image').alt='';
    document.getElementById('meta-name').textContent='';
    document.getElementById('meta-date').textContent='';
    document.getElementById('meta-location').textContent='';
    updateEmptyState();

});

