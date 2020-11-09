<template>
  <editor ref="editor" v-model="content" :init="init" />
</template>

<script>
import project from '@/script/config/project'
import request from '@/script/util/request'
import tinymce from 'tinymce/tinymce'
import Editor from '@tinymce/tinymce-vue'

import 'tinymce/themes/silver'
import 'tinymce/icons/default'

import 'tinymce/plugins/advlist'
import 'tinymce/plugins/anchor'
import 'tinymce/plugins/autolink'
import 'tinymce/plugins/autosave'
import 'tinymce/plugins/charmap'
import 'tinymce/plugins/code'
import 'tinymce/plugins/codesample'
import 'tinymce/plugins/directionality'
import 'tinymce/plugins/fullscreen'
import 'tinymce/plugins/hr'
import 'tinymce/plugins/image'
import 'tinymce/plugins/imagetools'
import 'tinymce/plugins/insertdatetime'
import 'tinymce/plugins/legacyoutput'
import 'tinymce/plugins/link'
import 'tinymce/plugins/lists'
import 'tinymce/plugins/media'
import 'tinymce/plugins/nonbreaking'
import 'tinymce/plugins/noneditable'
import 'tinymce/plugins/pagebreak'
import 'tinymce/plugins/paste'
import 'tinymce/plugins/preview'
import 'tinymce/plugins/print'
import 'tinymce/plugins/save'
import 'tinymce/plugins/searchreplace'
import 'tinymce/plugins/tabfocus'
import 'tinymce/plugins/table'
import 'tinymce/plugins/textpattern'
import 'tinymce/plugins/toc'
import 'tinymce/plugins/visualblocks'
import 'tinymce/plugins/visualchars'
import 'tinymce/plugins/wordcount'

export default {
  name: 'TextEditor',
  components: {
    Editor,
  },
  props: {
    height: {
      type: Number,
      default: 400,
    },
    value: {
      type: String,
      default: '',
    },
  },
  mounted() {
    this.content = this.value
  },
  data() {
    return {
      fileUrl: project.resourceRequestUrl + 'file',

      content: '',
      init: {
        language_url: './tinymce/langs/zh_CN.js',
        language: 'zh_CN',
        skin_url: './tinymce/skins/ui/oxide',
        content_css: './tinymce/skins/content/default/content.css',
        plugins:
          'advlist anchor autolink charmap code codesample directionality fullscreen hr image imagetools insertdatetime legacyoutput link lists media nonbreaking noneditable pagebreak paste preview print save searchreplace tabfocus table textpattern toc visualblocks visualchars wordcount',
        menubar: 'edit view insert format',
        toolbar:
          'fullscreen preview code wordcount | undo redo | formatselect fontsizeselect lineheight forecolor bold italic alignleft aligncenter alignright removeformat | image table numlist bullist',

        toolbar_mode: 'sliding',

        height: this.height,

        branding: false,
        convert_urls: false,

        images_upload_handler: (blobInfo, success, failure, progress) => {
          let formData = new FormData()
          formData.append('files', blobInfo.blob())

          request
            .post(this.fileUrl, formData)
            .then((data) => {
              success(this.fileUrl + '/' + data[0].uuid)
            })
            .catch(() => {
              failure('上传失败，请重试')
            })
        },

        init_instance_callback(editor) {
          editor.contentDocument.body.style.color = '#666'
        },
      },
    }
  },
  watch: {
    content(next) {
      this.$emit('input', next)
    },
    value(next) {
      if (next !== this.content) {
        this.content = next
      }
    },
  },
}
</script>

<style>
.tox-tinymce-aux {
  z-index: 10000 !important;
}
</style>
