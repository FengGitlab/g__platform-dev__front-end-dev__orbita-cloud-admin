<template>
  <div class="file-uploader">
    <input
      ref="uploader"
      type="file"
      v-show="false"
      :multiple="multiple"
      @change="handleFileChange"
    />

    <template v-if="multiple">
      <el-button-group>
        <el-button
          class="multi-upload-button"
          icon="el-icon-upload2"
          @click="handleUpload"
          :loading="loading"
        />
        <el-button
          class="multi-add-button"
          icon="el-icon-plus"
          @click="handleAdd"
        />
      </el-button-group>

      <div class="multi-file-list">
        <el-tooltip
          v-for="(uuid, index) of uuids"
          :key="uuid"
          :content="getFileStoreName(uuid)"
          placement="right"
        >
          <el-input class="multi-file-input" v-model="uuids[index]">
            <template slot="append">
              <el-button class="append-button" icon="el-icon-download" />
              <el-button
                class="append-button"
                icon="el-icon-close"
                @click="uuids.splice(index, 1)"
              />
            </template>
          </el-input>
        </el-tooltip>
      </div>
    </template>

    <el-tooltip v-else :content="getFileStoreName(uuids[0])" placement="right">
      <el-input v-model="uuids[0]">
        <template slot="append">
          <el-button
            class="append-button"
            icon="el-icon-upload2"
            @click="handleUpload"
            :loading="loading"
          />
          <el-button
            v-show="uuids[0]"
            class="append-button"
            icon="el-icon-download"
            @click="handleDownload(uuids[0])"
          />
        </template>
      </el-input>
    </el-tooltip>
  </div>
</template>

<script>
import project from '@/script/config/project'
import request from '@/script/util/request'

export default {
  name: 'FileUploader',
  props: {
    value: {
      type: [String, Array],
    },
    multiple: {
      type: Boolean,
      defalut: false,
    },
  },
  mounted() {
    this.uuids = this.multiple ? this.value : [this.value]
  },
  data() {
    return {
      files: [],
      fileStores: [],
      uuids: [],
      fileUrl: project.resourceRequestUrl + 'file',

      loading: false,
    }
  },
  methods: {
    handleUpload() {
      this.$refs.uploader.click()
    },
    handleAdd() {
      if (this.uuids.filter((uuid) => uuid.trim() === '').length > 0) {
        return
      }
      this.uuids.push('')
    },
    handleFileChange(e) {
      let files = e.target.files

      if (files.length <= 0) {
        return
      }

      this.loading = true

      let formData = new FormData()
      for (let f of files) {
        formData.append('files', f)
      }

      request
        .post(this.fileUrl, formData)
        .then((data) => {
          this.fileStores.push(...data)
          this.multiple
            ? this.uuids.push(...data.map((fileStore) => fileStore.uuid))
            : this.$set(this.uuids, 0, data[0].uuid)
          this.$refs.uploader.value = ''
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    handleDownload(uuid) {
      window.open(this.fileUrl + '/' + uuid)
    },
    getFileStoreName(uuid) {
      let fs = this.fileStores.filter((fs) => fs.uuid === uuid)[0]
      return fs ? fs.name : '?'
    },
  },
  watch: {
    uuids(next) {
      let uuids = next.filter((uuid) => uuid.trim() !== '')
      this.$emit('input', this.multiple ? uuids : uuids[0] || '')
    },
    value(next) {
      if (
        this.multiple &&
        next.filter((uuid) => uuid.trim() !== '').toString() !==
          this.uuids.filter((uuid) => uuid.trim() !== '').toString()
      ) {
        this.uuids = next
      } else if (!this.multiple && next !== this.uuids[0]) {
        this.uuids = [next]
      }
    },
  },
}
</script>

<style>
.file-uploader .file-name {
  width: 100px;
  display: block;
  overflow: hidden;
}

.file-uploader .append-button {
  margin-left: 20px;
  border-radius: 0;
  border-left: 1px solid #dcdfe6 !important;
}

.file-uploader .append-button:first-of-type {
  margin-left: -20px;
  border-radius: 0;
  border-left: 0px solid #dcdfe6 !important;
}

.file-uploader .multi-upload-button {
  margin-bottom: 5px;
}

.file-uploader .multi-file-list {
  height: 200px;
  overflow: auto;
  background-color: #f2f6fc;
  padding: 0 5px;
  border-radius: 4px;
}

.file-uploader .multi-file-input {
  margin-top: 5px;
}

.file-uploader .multi-file-input:last-of-type {
  margin-bottom: 5px;
}
</style>
