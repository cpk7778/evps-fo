<template>
    <div>
        <!-- 검색 입력 -->
        <InputText v-model="filtersCdGrp.global.value" placeholder="Keyword Search" class="mr-2" />

        <!-- DataTable -->
        <DataTable
            ref="dtCdGrp"
            :value="objDataListCdGrp"
            dataKey="rowKey"
            v-model:selection="selectedObjDataCdGrp"
            v-model:filteredValue="filteredListCdGrp"
            selectionMode="single"
            :metaKeySelection="true"
            @rowSelect="onRowSelectCdGrp"
            :filters="filtersCdGrp"
            :rows="10"
            :paginator="true"
            responsiveLayout="scroll"
        >
            <!-- 컬럼 예시 -->
            <Column field="cdGrp" header="Code" />
            <Column field="cdNm" header="Name" />
        </DataTable>
    </div>
</template>

<script setup>
import { FilterMatchMode } from '@primevue/core';
import { nextTick, ref, watch } from 'vue';

// 데이터
const objDataListCdGrp = ref([]); // 전체 데이터
const filteredListCdGrp = ref([]); // 필터링된 데이터
const selectedObjDataCdGrp = ref(null); // 선택된 row

// 필터
const filtersCdGrp = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

// row 선택 시 실행
function onRowSelectCdGrp() {
    console.log('선택된 row:', selectedObjDataCdGrp.value);
    // 여기서 상세 조회 등 로직 실행 가능
    const params = {
        cdGrp: selectedObjDataCdGrp.value?.rowKey || null
    };
    fetchCdList(params);
}

// 필터링 결과 변경 시 첫 번째 row 자동 선택
watch(
    filteredListCdGrp,
    async (newFiltered) => {
        await nextTick(); // DOM 업데이트 후 처리
        if (newFiltered?.length > 0) {
            selectedObjDataCdGrp.value = newFiltered[0];
            onRowSelectCdGrp();
        } else {
            selectedObjDataCdGrp.value = null;
        }
    },
    { immediate: true, deep: true }
);

onMounted(() => {
    fetchCdList();
});

// 예시: 데이터 fetch 함수
async function fetchCdList() {
    // axios 호출 예시
    // const res = await axios.post('/sys/cd/inqrList', params);
    // objDataListCdGrp.value = res.data;

    // 테스트용 더미 데이터
    objDataListCdGrp.value = [
        { rowKey: '1', cdGrp: 'A', cdNm: 'Alpha' },
        { rowKey: '2', cdGrp: 'B', cdNm: 'Beta' },
        { rowKey: '3', cdGrp: 'C', cdNm: 'Charlie' }
    ];
}
</script>
