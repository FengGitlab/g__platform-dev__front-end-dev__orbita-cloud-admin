<template>
  <div class="entity-search">
    <el-select
      v-model="searchField"
      placeholder="查询属性"
      class="search-field-select"
    >
      <el-option
        v-for="field of searchFields"
        :key="field.field"
        :label="field.label"
        :value="field.field"
      />
    </el-select>

    <el-select
      v-model="matchType"
      placeholder="查询类型"
      class="match-type-select"
    >
      <el-option
        v-for="mt of matchTypes"
        :key="mt.value"
        :label="mt.label"
        :value="mt.value"
      />
    </el-select>

    <el-input
      v-if="matchTypeType === 'string'"
      placeholder="值"
      class="search-value-input"
      clearable
      v-model="searchValue"
      @keyup.enter.native="handleSearch"
    />
    <el-input
      v-if="matchTypeType === 'number'"
      type="number"
      placeholder="数值"
      class="search-value-input"
      clearable
      v-model="searchValue"
      @keyup.enter.native="handleSearch"
    />
    <el-select
      v-if="matchTypeType === 'boolean'"
      placeholder="布尔值"
      class="search-value-input"
      clearable
      v-model="searchValue"
      @keyup.enter.native="handleSearch"
    >
      <el-option label="是 / 真" value="true" />
      <el-option label="否 / 假" value="false" />
    </el-select>
    <el-date-picker
      v-if="matchTypeType === 'date'"
      class="search-value-input"
      placeholder="日期"
      type="date"
      value-format="yyyy-MM-dd"
      v-model="searchValue"
      @keyup.enter.native="handleSearch"
    />
    <el-date-picker
      v-if="matchTypeType === 'time'"
      class="search-value-input"
      placeholder="时间"
      type="datetime"
      value-format="yyyy-MM-dd HH:mm:ss"
      v-model="searchValue"
      @keyup.enter.native="handleSearch"
    />

    <el-button
      icon="el-icon-search"
      type="primary"
      class="search-button"
      @click="handleSearch"
    />
  </div>
</template>

<script>
import { findSuperComponent, findSubComponents } from '@/script/util/comp'

export default {
  name: 'EntitySearch',
  mounted() {
    this.searchFields = findSubComponents(
      findSuperComponent(this, 'ElContainer'),
      'ElTableColumn'
    )
      .filter((col) => col.prop && col.label)
      .map((col) => ({ field: col.prop, label: col.label }))

    this.searchField =
      this.searchFields && this.searchFields.length > 0
        ? this.searchFields[0].field
        : ''
  },
  data() {
    const matchTypes = [
      {
        label: '包含字符串',
        value: 'LIKE',
        type: 'string',
      },
      {
        label: '不包含字符串',
        value: 'NOT_LIKE',
        type: 'string',
      },
      {
        label: '等于',
        value: 'EQUAL',
        type: 'string',
      },
      {
        label: '不等于',
        value: 'NOT_EQUAL',
        type: 'string',
      },
      {
        label: '布尔值等于',
        value: 'IS_TRUE',
        type: 'boolean',
      },
      {
        label: '是否为空',
        value: 'IS_NULL',
        type: 'boolean',
      },
      {
        label: '小于',
        value: 'LESS_THAN',
        type: 'number',
      },
      {
        label: '小于或等于',
        value: 'LESS_THAN_EQUAL',
        type: 'number',
      },
      {
        label: '大于',
        value: 'GREATER_THAN',
        type: 'number',
      },
      {
        label: '大于或等于',
        value: 'GREATER_THAN_EQUAL',
        type: 'number',
      },
      {
        label: '日期',
        value: 'WHEN',
        type: 'date',
      },
      {
        label: '早于',
        value: 'BEFORE',
        type: 'time',
      },
      {
        label: '早于或等于',
        value: 'BEFORE_WHEN',
        type: 'time',
      },
      {
        label: '晚于',
        value: 'AFTER',
        type: 'time',
      },
      {
        label: '晚于或等于',
        value: 'AFTER_WHEN',
        type: 'time',
      },
    ]

    return {
      searchFields: [],
      searchField: '',
      searchValue: '',
      matchType: matchTypes[0].value,
      matchTypeType: matchTypes[0].type,
      matchTypes: matchTypes,
    }
  },
  methods: {
    handleSearch() {
      this.$emit('search', {
        searchField: this.searchField,
        matchType: this.matchType,
        searchValue: this.searchValue,
      })
    },
  },
  watch: {
    matchType(next, prev) {
      let nextMt = this.matchTypes.filter((mt) => mt.value === next)[0]
      this.matchTypeType = nextMt.type

      if (!prev) {
        return
      }

      let prevMt = this.matchTypes.filter((mt) => mt.value === prev)[0]

      if (prevMt.type !== nextMt.type) {
        this.searchValue = ''
      }
    },
  },
}
</script>

<style>
.entity-search {
  overflow: hidden;
  white-space: nowrap;
}

.entity-search .search-field-select {
  width: 150px;
}

.entity-search .search-field-select input {
  border-radius: 4px 0 0 4px;
  border-color: #dcdfe6 !important;
}

.entity-search .match-type-select {
  width: 150px;
}

.entity-search .match-type-select input {
  border-radius: 0;
  border-left: none;
  border-right: none;
  border-color: #dcdfe6 !important;
}

.entity-search .search-value-input {
  width: 250px !important;
}

.search-value-input input {
  border-radius: 0;
}

.search-button {
  border-radius: 0 4px 4px 0;
}
</style>
