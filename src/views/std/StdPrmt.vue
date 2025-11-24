<script setup>
import axios from '@/api/index';
import CodeCombo from '@/components/common/CodeCombo.vue';
import { FilterMatchMode } from '@primevue/core';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';

// 상태
const items = ref([]);
const loading = ref(false);
const error = ref('');
const total = ref(0);

const toast = useToast();
const dt = ref();
const objDataList = ref();
const objData = ref({});
const selectedObjDataList = ref();

const detailDialog = ref(false);
const deltDialog = ref(false);
const chkDeltDialog = ref(false);

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});
const submitted = ref(false);

//const refresh = () => fetchList();
onMounted(() => {
    fetchList();
});

const schSiteCd = ref('');
const schEngyTy = ref('');
const schPrmtTy = ref('');
// API
const fetchList = async () => {
    const params = {
        siteCd: schSiteCd.value,
        engyTy: schEngyTy.value,
        prmtTy: schPrmtTy.value
    };
    console.log('cndParam-->', params);
    loading.value = true;
    error.value = '';
    try {
        const [list, cnt] = await Promise.all([
            axios.post('/std/prmt/inqrList', params),
            //cmmnApi.inqrList("/std/prmt/inqrPage", params),
            100 //axios.get('/std/prmt/count')
        ]);
        //items.value = Array.isArray(list) ? list : [];
        objDataList.value = Array.isArray(list) ? list : [];
        total.value = Number(cnt) || items.value.length;
    } catch (e) {
        error.value = e.message || '불러오기 실패';
    } finally {
        loading.value = false;
    }
};

function openNew() {
    isEditMode.value = false;
    objData.value = {};
    submitted.value = false;
    detailDialog.value = true;
}

function openEdit(prod) {
    isEditMode.value = true;
    objData.value = { ...prod };
    detailDialog.value = true;
}

function confirmDelete(prod) {
    objData.value = prod;
    deltDialog.value = true;
}

function hideDialog() {
    detailDialog.value = false;
    submitted.value = false;
}

//const isEditMode = computed(() => !!objData.value.siteCd)
const isEditMode = ref(false);

function saveObjData() {
    submitted.value = true;
    if (objData?.value.prmtNm?.trim()) {
        //console.log("objData",JSON.stringify(objData.value, null, 2))
        //showAlert(objData.value);
        if (objData.value.rowKey) {
            //수정
            console.log('Updated');
            objDataList.value[findIndexById(objData.value.id)] = objData.value;
            toast.add({ severity: 'success', summary: 'Successful', detail: 'Updated', life: 3000 });
        } else {
            console.log('Created');
            objDataList.value.push(objData.value);
            toast.add({ severity: 'success', summary: 'Successful', detail: 'Created', life: 3000 });
        }
        save(objData.value);
        detailDialog.value = false;
        objData.value = {};
    }
}

const save = async (payload) => {
    console.log('save');
    await axios.put('/std/prmt/save', payload);
    //await cmmnApi.save('/std/prmt/save', payload);
    await fetchList();
};

function deltObjData() {
    objDataList.value = objDataList.value.filter((val) => val.rowKey !== objData.value.rowKey);
    delt(objData.value);
    deltDialog.value = false;
    objData.value = {};
    toast.add({ severity: 'success', summary: 'Successful', detail: 'Data Deleted', life: 3000 });
}

//삭제
const delt = async (payload) => {
    console.log('delt');
    await axios.delete('/std/prmt/delt', { data: payload });
    //await cmmnApi.delt('/std/prmt/delt', payload);
    await fetchList();
};

function exportCSV() {
    dt.value.exportCSV();
}

function confirmDeleteSelected() {
    console.log('체크삭제');
    chkDeltDialog.value = true;
}

function chkDeltObjDataList() {
    const payload = {
        siteCd: selectedObjDataList.value[0].siteCd,
        rowKeys: selectedObjDataList.value.map((item) => item.rowKey)
    };

    console.log('삭제 payload:', payload);
    // 예: { rowKeys: [101, 102, 103] }
    // objDataList에서 선택된 rowKey 제거
    objDataList.value = objDataList.value.filter((item) => !payload.rowKeys.includes(item.rowKey));

    chkDelt(payload);

    chkDeltDialog.value = false;
    selectedObjDataList.value = []; // ✅ null 대신 빈 배열로 초기화

    toast.add({ severity: 'success', summary: 'Successful', detail: 'Datas Deleted', life: 3000 });
}

//삭제
const chkDelt = async (payload) => {
    console.log('chkDelt');
    console.log('삭제 payload:', payload);
    await axios.delete('/std/prmt/deltList', { data: payload });
    //await cmmnApi.delt('/std/prmt/delt', payload);
    await fetchList();
};

const clearFilter = () => {
    schEngyTy.value = '';
    schPrmtTy.value = '';
    prmtTyRef.value?.clear();
    filters.value['global'].value = '';
};

function findIndexById(id) {
    let index = -1;
    for (let i = 0; i < objDataList.value.length; i++) {
        if (objDataList.value[i].id === id) {
            index = i;
            break;
        }
    }

    return index;
}

const schPrmtTyRef = ref(null);
const onSchEngyTyChange = async (newValue) => {
    //console.log('상위 변경됨:', schEngyTy.value, newValue)

    // 하위 콤보 fetchItems() 호출 (params에 상위 값 전달)
    await schPrmtTyRef.value?.fetchItems({
        paramOne: 'PRMT_TY',
        paramTwo: schEngyTy.value, // 상위 선택값 기반 하위 조건 전달
        autoSelectFirst: false
    });
    schPrmtTy.value = '';
};

// 하위 콤보 참조
// const childComboRef = ref<InstanceType<typeof CommonCombo> | null>(null)
const prmtTyRef = ref(null);
const onEngyTyChange = async (newValue) => {
    //console.log('상위 변경됨:', newValue)

    // 하위 콤보 fetchItems() 호출 (params에 상위 값 전달)
    await prmtTyRef.value?.fetchItems({
        paramOne: 'PRMT_TY',
        paramTwo: newValue, // 상위 선택값 기반 하위 조건 전달
        autoSelectFirst: true
    });

    fetchList();
    //objData.value.prmtTy = ''
};

// alert()를 사용하여 제품 정보 표시
function showAlert(data) {
    alert(JSON.stringify(data, null, 2));
}
</script>

<template>
    <div class="flex flex-col overflow-hidden">
        <div class="flex-1 p-0 m-0 overflow-auto">
            <Toolbar class="mb-2">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
                    <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedObjDataList || !selectedObjDataList.length" />
                </template>
                <template #end>
                    <Button type="button" icon="pi pi-filter-slash" label="Clear" outlined @click="clearFilter()" class="mr-2" />
                    <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template>
            </Toolbar>
            <div class="card min-h-[730px] flex flex-col gap-6 p-4 m-0 shadow-sm border border-surface-200 rounded-lg">
                <DataTable
                    ref="dt"
                    v-model:selection="selectedObjDataList"
                    :value="objDataList"
                    dataKey="rowKey"
                    :paginator="true"
                    :rows="10"
                    :filters="filters"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    :rowsPerPageOptions="[5, 10, 25]"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} objDataList"
                >
                    <template #header>
                        <div class="flex justify-between">
                            <div>
                                <CodeCombo id="schSiteCd" ref="schSiteCdRef" v-model="schSiteCd" type="select" :params="{ tableNm: 'StdSite' }" label-key="name" value-key="value" placeholder="All" class="mr-2" :autoSelectFirst="false" />
                                <CodeCombo
                                    id="schEngyTy"
                                    ref="schEngyTyRef"
                                    v-model="schEngyTy"
                                    type="select"
                                    :params="{ paramOne: 'ENGY_TY' }"
                                    label-key="name"
                                    value-key="value"
                                    placeholder="All"
                                    class="mr-2"
                                    :autoSelectFirst="false"
                                    @change="onSchEngyTyChange"
                                />
                                <CodeCombo id="schPrmtTy" ref="schPrmtTyRef" v-model="schPrmtTy" type="select" :params="{ paramOne: 'PRMT_TY' }" label-key="name" value-key="value" placeholder="All" class="mr-2" :autoSelectFirst="false" />
                            </div>

                            <IconField style="min-width: 8rem">
                                <InputIcon>
                                    <i class="pi pi-search" />
                                </InputIcon>
                                <InputText v-model="filters['global'].value" placeholder="Keyword Search" class="mr-2" />
                                <Button type="button" class="mr-2 mb-2" label="Search" icon="pi pi-search" :loading="loading[0]" @click="fetchList()" />
                            </IconField>
                        </div>
                    </template>

                    <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
                    <Column header="수정/삭제" :exportable="false" style="min-width: 8rem">
                        <template #body="slotProps">
                            <div class="flex gap-1 items-center h-6">
                                <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="openEdit(slotProps.data)" />
                                <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                            </div>
                        </template>
                    </Column>
                    <!-- <Column field="siteCd" header="siteCd" sortable style="min-width: 4rem"></Column> -->
                    <Column field="siteNm" header="사이트" sortable headerClass="text-center" bodyClass="text-center" style="min-width: 7rem"></Column>
                    <!-- <Column field="prmtId" header="prmtId" sortable style="min-width: 4rem"></Column> -->
                    <Column field="prmtNm" header="파라미터" sortable style="min-width: 15rem"></Column>
                    <!-- <Column field="prmtTy" header="prmtTy" sortable style="min-width: 6rem"></Column> -->
                    <Column field="prmtTyNm" header="파라미터유형" sortable style="min-width: 10rem"></Column>
                    <!-- <Column field="engyTy" header="engyTy" sortable style="min-width: 6rem"></Column> -->
                    <Column field="engyTyNm" header="에너지유형" sortable :headerStyle="{ textAlign: 'center' }" style="text-align: center; min-width: 10rem"></Column>
                    <Column field="dataPerdCdNm" header="주기" sortable style="min-width: 8rem"></Column>
                    <Column field="sumyTyNm" header="집계유형" sortable style="min-width: 8rem"></Column>
                    <Column field="valTyNm" header="값유형" sortable style="min-width: 8rem"></Column>
                    <Column field="unitCdNm" header="단위" sortable style="min-width: 8rem"></Column>
                    <Column field="alamYn" header="알람" sortable style="min-width: 8rem"></Column>
                    <Column field="acmlYn" header="적산" sortable style="min-width: 8rem"></Column>
                    <!-- <Column field="vlidMinVal" header="유효최소" sortable style="min-width: 8rem"></Column> -->
                    <!-- <Column field="vlidMaxVal" header="유효최대" sortable style="min-width: 8rem"></Column> -->
                    <Column field="vrtlYn" header="가상" sortable style="min-width: 8rem"></Column>
                    <Column field="vsblYn" header="표시" sortable style="min-width: 8rem"></Column>
                </DataTable>
            </div>
        </div>

        <Dialog v-model:visible="detailDialog" :style="{ width: '500px' }" header="Details" :modal="true">
            <div class="flex flex-col gap-6">
                <div class="flex items-center grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="siteCd" class="block font-bold mb-3">사이트</label>
                        <CodeCombo
                            id="siteCd"
                            ref="siteCdRef"
                            v-model="objData.siteCd"
                            type="select"
                            :params="{ tableNm: 'StdSite' }"
                            label-key="name"
                            value-key="value"
                            placeholder="Choice"
                            class="w-full mr-2"
                            required="true"
                            autofocus
                            :invalid="submitted && !objData.siteCd"
                            :autoSelectFirst="true"
                            :disabled="isEditMode"
                        />
                    </div>
                    <div class="col-span-6">
                        <label for="vrtlYn" class="block font-bold mb-3">가상여부</label>
                        <CodeCombo ref="vrtlYnRef" v-model="objData.vrtlYn" type="radio" :params="{ paramOne: 'C0007' }" label-key="name" value-key="value" name="가상여부" :columns="4" :colspans="2" defaultValue="N" />
                    </div>
                </div>
                <div>
                    <label for="prmtNm" class="block font-bold mb-3">파라미터명</label>
                    <InputText id="prmtNm" v-model.trim="objData.prmtNm" required="true" autofocus :invalid="submitted && !objData.prmtNm" fluid />
                    <small v-if="submitted && !objData.prmtNm" class="text-red-500">파라미터명 is required.</small>
                </div>
                <div class="flex items-center grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="engyTy" class="block font-bold mb-3">에너지유형</label>
                        <CodeCombo
                            id="engyTy"
                            ref="engyTyRef"
                            v-model="objData.engyTy"
                            type="select"
                            :params="{ paramOne: 'ENGY_TY' }"
                            label-key="name"
                            value-key="value"
                            placeholder="Choice"
                            class="w-full mr-2"
                            @change="onEngyTyChange"
                            required="true"
                            autofocus
                            :invalid="submitted && !objData.engyTy"
                            :autoSelectFirst="true"
                        />
                        <small v-if="submitted && !objData.engyTy" class="text-red-500">에너지유형 is required.</small>
                    </div>
                    <div class="col-span-6">
                        <label for="prmtTy" class="block font-bold mb-3">파라미터유형</label>
                        <CodeCombo ref="prmtTyRef" v-model="objData.prmtTy" type="select" :params="{ paramOne: 'PRMT_TY' }" label-key="name" value-key="value" placeholder="Choice" class="w-full mr-2" :autoSelectFirst="true" />
                    </div>
                </div>
                <div>
                    <label for="dataPerdCd" class="block font-bold mb-3">주기</label>
                    <CodeCombo ref="radioRef" v-model="objData.dataPerdCd" type="radio" :params="{ paramOne: 'DATA_PERD_CD' }" label-key="name" value-key="value" name="주기" :columns="4" :colspans="1" />
                </div>
                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="sumyTy" class="block font-bold mb-3">집계유형</label>
                        <CodeCombo ref="sumyTyRef" v-model="objData.sumyTy" type="select" :params="{ paramOne: 'SUMY_TY' }" label-key="name" value-key="value" placeholder="Choice" class="w-full mr-2" :autoSelectFirst="true" />
                    </div>
                    <div class="col-span-6">
                        <label for="unitCd" class="block font-bold mb-3">단위</label>
                        <CodeCombo ref="unitCdRef" v-model="objData.unitCd" type="select" :params="{ paramOne: 'UNIT_CD' }" label-key="name" value-key="value" placeholder="Choice" class="w-full mr-2" :autoSelectFirst="true" />
                    </div>
                </div>

                <div class="flex items-center grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="valTy" class="block font-bold mb-3">값유형</label>

                        <CodeCombo
                            ref="valTyRef"
                            v-model="objData.valTy"
                            api-path="/cmmn/cmmnCombo/inqrList"
                            type="select"
                            :params="{ paramOne: 'VAL_TY' }"
                            label-key="name"
                            value-key="value"
                            placeholder="Choice"
                            class="w-full mr-2"
                            :autoSelectFirst="true"
                        />
                    </div>
                    <div class="col-span-6">
                        <span class="block font-bold mb-4">알람여부</span>
                        <CodeCombo ref="radioRef" v-model="objData.alamYn" type="radio" :params="{ paramOne: 'C0007' }" label-key="name" value-key="value" name="알람여부" :columns="4" :colspans="2" />
                    </div>
                </div>

                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="acmlYn" class="block font-bold mb-3">적산여부</label>
                        <CodeCombo id="acmlYn" ref="acmlYnRef" v-model="objData.acmlYn" type="radio" :params="{ paramOne: 'C0007' }" label-key="name" value-key="value" name="적산여부" :columns="4" :colspans="2" defaultValue="N" />
                    </div>
                    <div class="col-span-6">
                        <span class="block font-bold mb-4">표시여부</span>
                        <CodeCombo ref="vsblYnRef" v-model="objData.vsblYn" type="radio" :params="{ paramOne: 'C0007' }" label-key="name" value-key="value" name="표시여부" :columns="4" :colspans="2" />
                    </div>
                </div>
            </div>

            <template #footer>
                <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
                <Button label="Save" icon="pi pi-check" @click="saveObjData" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deltDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="objData"
                    >Are you sure you want to delete <b>{{ objData.name }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deltDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deltObjData" />
            </template>
        </Dialog>

        <Dialog v-model:visible="chkDeltDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="selectedObjDataList">Are you sure you want to delete the selected Data?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="chkDeltDialog = false" />
                <Button label="Yes" icon="pi pi-check" text @click="chkDeltObjDataList" />
            </template>
        </Dialog>

        <div v-if="error" class="error-box">
            <i class="pi pi-exclamation-triangle"></i>
            {{ error }}
        </div>

        <div v-if="loading" class="skeleton-grid">
            <div v-for="n in 8" :key="n" class="skeleton-card"></div>
        </div>
    </div>
</template>
<style scoped>
/* 로딩/에러/빈상태 */
.skeleton-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
}
.skeleton-card {
    height: 160px;
    background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 37%, #f3f4f6 63%);
    background-size: 400% 100%;
    animation: shine 1.4s ease infinite;
    border-radius: 12px;
}
@keyframes shine {
    0% {
        background-position: 100% 0;
    }
    100% {
        background-position: 0 0;
    }
}

.error-box {
    color: #991b1b;
    background: #fee2e2;
    border: 1px solid #fecaca;
    padding: 12px;
    border-radius: 8px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
}
.empty-state {
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: #94a3b8;
}
.empty-state i {
    font-size: 28px;
    color: #cbd5e1;
}

.text-center {
    text-align: center;
}
</style>
