<template>
  <el-container class="entity-container">
    <el-header class="entity-header">
      <entity-search class="entity-search" @search="handleSearch" />

      <el-button-group class="entity-button-group">
        <el-button
          icon="el-icon-refresh"
          :loading="loading"
          @click="fetchPage"
        />
        <el-button
          icon="el-icon-delete"
          :disabled="!selectedIds || selectedIds.length <= 0"
          @click="fetchDelete"
        />
      </el-button-group>

      <!-- <el-upload
        :action="fileUrl"
        :show-file-list="false"
        :on-success="handleUploadSuccess"
        :on-error="handleUploadError"
      >
        <el-button icon="el-icon-upload2"></el-button>
      </el-upload> -->
    </el-header>

    <el-main class="entity-main">
      <el-table
        class="entity-table"
        border
        highlight-current-row
        height="calc(100vh - 180px)"
        :data="pageData.content"
        @sort-change="handleSort"
        @row-dblclick="handleEdit"
        @selection-change="handleSelect"
      >
        <el-table-column type="selection" align="center" width="60" />

        <el-table-column
          prop="id"
          label="ID"
          sortable="custom"
          align="center"
          width="100"
        />
        <el-table-column
          prop="uuid"
          label="UUID"
          sortable="custom"
          align="center"
          width="160"
        />
        <el-table-column
          prop="path"
          label="文件标识"
          sortable="custom"
          align="center"
        />
        <el-table-column
          prop="name"
          label="文件名"
          sortable="custom"
          align="center"
        />
        <el-table-column
          prop="fileType"
          label="文件类型"
          sortable="custom"
          align="center"
          width="200"
        >
          <template slot-scope="scope">
            {{ `${scope.row.formattedFileType}（${scope.row.fileType}）` }}
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="上传时间"
          sortable="custom"
          align="center"
          width="200"
        />
        <el-table-column
          prop="disabled"
          label="禁用状态"
          align="center"
          width="100"
        >
          <el-tag
            slot-scope="scope"
            :type="scope.row.disabled === true ? 'danger' : 'success'"
          >
            {{ scope.row.disabled === true ? '已禁用' : '已启用' }}
          </el-tag>
        </el-table-column>
        <el-table-column label="操作" align="center" width="100">
          <template slot-scope="scope">
            <el-button @click="fecthDownload(scope.row.uuid)" type="text">
              下载
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-main>

    <el-footer class="entity-footer">
      <el-pagination
        class="entity-pagination"
        background
        layout="total, sizes, prev, pager, next, jumper"
        :page-sizes="[20, 50, 100]"
        :total="pageData.totalElements"
        :current-page="pageParams.pageNumber + 1"
        @size-change="handlePageSizeChange"
        @current-change="handlePageNumberChange"
      />
    </el-footer>

    <edit :entity="editEntity" @cancel="handleEditCancel" />
  </el-container>
</template>

<script>
import Edit from './Edit'
import project from '@/script/config/project'
import request from '@/script/util/request'
import { deepCopyPojo } from '@/script/util/object'
import { getToken } from '@/script/util/token'

export default {
  name: 'FileStore',
  components: {
    Edit,
  },
  mounted() {
    this.fetchPage()
  },
  data() {
    return {
      pageData: {
        totalElements: 0,
        content: [],
      },

      pageParams: {
        pageNumber: 0,
        pageSize: 20,
        matchType: '',
        searchField: '',
        searchValue: '',
        sortField: '',
        direction: '',
      },

      editEntity: '',
      selectedIds: [],

      loading: false,

      fileUrl: project.resourceRequestUrl + 'file',
    }
  },
  methods: {
    fetchPage() {
      this.loading = true
      request
        .get('/file-store/file-store/page', this.pageParams)
        .then((data) => {
          this.pageData = data
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    fetchDelete() {
      this.$confirm(`是否删除${this.selectedIds.length}条数据？`, '删除', {
        confirmButtonText: '删除',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.loading = true
          request
            .delete('/file-store/file-store', { ids: this.selectedIds })
            .then((data) => {
              this.fetchPage()
              this.loading = false
            })
            .catch(() => {
              this.loading = false
            })
        })
        .catch(() => {})
    },
    fecthDownload(uuid) {
      window.open(this.fileUrl + '/' + uuid)
    },
    handleSearch({ searchField, matchType, searchValue }) {
      this.pageParams.matchType = matchType
      this.pageParams.searchField = searchField
      this.pageParams.searchValue = searchValue
      this.fetchPage()
    },
    handleSort({ prop, order }) {
      this.pageParams.sortField = prop
      this.pageParams.direction =
        order === 'ascending' ? 'ASC' : order === 'descending' ? 'DESC' : ''
      this.fetchPage()
    },
    handlePageSizeChange(next) {
      this.pageParams.pageNumber = 0
      this.pageParams.pageSize = next
      this.fetchPage()
    },
    handlePageNumberChange(next) {
      this.pageParams.pageNumber = next - 1
      this.fetchPage()
    },
    handleSelect(selection) {
      this.selectedIds = selection.map((s) => s.id)
    },
    handleEdit(entity) {
      this.editEntity = deepCopyPojo(entity)
    },
    handleEditCancel() {
      this.editEntity = ''
      this.fetchPage()
    },
    handleUploadSuccess(response) {
      if (response.code === 200) {
        this.$message.success('上传成功')
      } else {
        this.$message.error(response.data)
      }
      this.fetchPage()
    },
    handleUploadError() {
      this.$message.error('网络异常')
    },
  },
}
</script>
