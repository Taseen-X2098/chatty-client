<template>

  <div :id="id" class="modal">

    <div class="modal-content">

      <a href="#!" class="modal-close waves-effect waves-green btn-flat">
        <i class="material-icons">close</i>
      </a>

      <div class="img-container valign-wrapper" :style="{ borderRadius }">
        <img ref="img" :src="`http://localhost:8000/storage/profiles/${defaultImageUrl}`" class="img-responsive">
      </div>

      <form method="post" enctype="multipart/form-data">
        <div class="file-field input-field">
          <div class="btn blue">
            <span>File</span>
            <input ref="fileInput" type="file" name="image" @change="previewImage">
          </div>
          <div class="file-path-wrapper">
            <input ref="fileInputText" class="file-path" type="text" spellcheck="false">
          </div>
        </div>
      </form>

      <div class="buttons">
        <button class="btn one blue white-text" @click="uploadFunc">{{ text }}</button>
        <button class="btn two white blue-text" @click="removeImage">Remove</button>
      </div>
    </div>

  </div>
</template>

<script>
import axios from 'axios';
import { ref, onMounted, onUpdated } from 'vue';

export default {
  props: {
    imageEndPoint: [ String, Object ],
    optFunction: {
      type: Function,
      required: false,
      default: () => {}
    },
    defaultImageUrl: {
      type: String,
      required: false,
      default: 'white.png'
    },
    id: String
  },
  setup(props){
    const init = () => window.M.Modal.init(document.querySelectorAll('.modal'));
    onMounted(init)
    onUpdated(init)

    const img = ref(null);
    const fileInput = ref(null);
    const fileInputText = ref(null);
    const text = ref('upload');
    const borderRadius = ref('50%');

    if((typeof props.imageEndPoint) == 'object'){
      text.value = 'Send';
      borderRadius.value = '0'
    }

    const previewImage = e => {
      img.value.src = URL.createObjectURL(e.target.files[0]);
    }

    const removeImage = () => {
      fileInput.value.type = 'text'
      fileInput.value.type = 'file'

      fileInputText.value.value = '';

      img.value.src = '/storage/profiles/avatar.png'
    }

    const uploadFunc = () => {
      const fileData = new FormData();
      fileData.append('image', fileInput.value.files[0])

      if(fileInput.value.files.length == 0) return false;

      if((typeof props.imageEndPoint) == 'object') {
        fileData.append('reciever_id', props.imageEndPoint.reciever_id)
        props.optFunction(img.value.src, window.M.Modal.getInstance(document.querySelectorAll('.modal')[1]));

        axios.post(props.imageEndPoint.url, fileData)
          .then(({ data  }) => console.log(data))
      }else{
        axios.post(props.imageEndPoint, fileData)
          .then(({ data  }) => console.log(data))
      }
    }

    return {
      img, previewImage, removeImage, fileInput, fileInputText, uploadFunc, text, borderRadius
    }
  }
}

</script>

<style lang="scss" scoped>
.modal{
  height: 75%;
  .modal-content{
    position: relative;
    .img-container{
      height: 300px;
      width: 300px;
      overflow: hidden;
      border-radius: 50%;
      margin-left: calc((100% - 300px) / 2);
      border: 10px solid #f0f0f0;
      .img-responsive{
        max-width: 280px;
      }
    }

    .modal-close{
      position: absolute;
      top: 10px; 
      right: 10px;
    }
    .buttons{
      width: 100%;
      position: relative;
      .btn{
        position: absolute;
        &.one{
          right: calc(50% + 10px);
        }
        &.two{
          left: calc(50% + 10px);
        }
      }
    }
  }
}
</style>