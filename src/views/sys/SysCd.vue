<script setup>
import axios from '@/api/index';
import { FilterMatchMode } from '@primevue/core';
import { useToast } from 'primevue/usetoast';
import { nextTick, onMounted, reactive, ref, watch } from 'vue';

// 상태
const items = ref([]);
const loading = ref(false);
const error = ref('');
const total = ref(0);

const toast = useToast();
const dtCdGrp = ref();
const objDataListCdGrp = ref([]);
const filteredListCdGrp = ref([]); // 필터링된 데이터
const objDataCdGrp = ref({});
const selectedObjDataCdGrp = ref({});

const dtCd = ref();
const objDataListCd = ref([]);
// const objDataCd = ref({});
const objDataCd = reactive({
    cdGrp: ''
});

const selectedObjDataCd = ref({});

const filtersCdGrp = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const filtersCd = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const submitted = ref(false);
const modifiedRows = ref(new Set());

const isSelectedCdGrp = ref(false);
const isEditCd = ref(false);

const isEditMode = ref(false);

const dialogDetailCdGrp = ref(false);
const dialogDeleteCdGrp = ref(false);

const dialogDetailCd = ref(false);
const dialogConfirmEditCd = ref(false);

const dialogDeleteCheckCd = ref(false);

const selectedObjDataListCd = ref();

const selectYn = ref([
    { label: 'N', value: 'N' },
    { label: 'Y', value: 'Y' }
]);

const columns = ref([
    { field: 'cdGrp', header: '그룹', width: '12%', edit: false, type: 'input' },
    { field: 'cd', header: '코드', width: '12%', edit: false, type: 'input' },
    { field: 'cdNm', header: '코드명', width: '25%', edit: true, type: 'input' },
    { field: 'upCd', header: '상위코드', width: '12%', edit: true, type: 'input' },
    { field: 'expnVal', header: '확장값', width: '12%', edit: true, type: 'input' },
    { field: 'sortNo', header: '정렬', width: '12%', edit: true, type: 'num' },
    { field: 'useYn', header: '사용', width: '12%', edit: true, type: 'select' }
]);

onMounted(() => {
    fetchListCdGrp();
});

// API
const fetchListCdGrp = async () => {
    const params = {};
    loading.value = true;
    error.value = '';
    try {
        const list = await axios.post('/sys/cdGrp/inqrList', params);
        //items.value = Array.isArray(list) ? list : [];
        objDataListCdGrp.value = Array.isArray(list) ? list : [];
        total.value = Number(cnt) || items.value.length;

        // 첫 번째 row 자동 선택
        if (objDataListCdGrp.value.length > 0) {
            selectedObjDataCdGrp.value = objDataListCdGrp.value[0];
        }
    } catch (e) {
        error.value = e.message || '불러오기 실패';
    } finally {
        loading.value = false;
    }
};
const fetchCdList = async (params) => {
    loading.value = true;
    error.value = '';
    try {
        const list = await axios.post('/sys/cd/inqrList', params);

        items.value = Array.isArray(list) ? list : [];

        objDataListCd.value = items.value.map((item) => ({
            ...item,
            sortNo: parseInt(item.sortNo) || 0
        }));

        //objDataListCd.value = Array.isArray(list) ? list : [];
        total.value = Number(cnt) || items.value.length;
    } catch (e) {
        error.value = e.message || '불러오기 실패';
    } finally {
        loading.value = false;
    }
};

function onRowSelectCdGrp() {
    //console.log('selectedObjDataCdGrp ==>', selectedObjDataCdGrp.value.rowKey);
    const params = {
        cdGrp: selectedObjDataCdGrp.value?.rowKey || null
    };
    fetchCdList(params);
    isSelectedCdGrp.value = true;
}

const onCellEditComplete = (event) => {
    let { data, newValue, field } = event;

    if (data[field] === newValue) {
        return;
    }
    switch (field) {
        case 'sortNo':
            if (isPositiveInteger(newValue)) data[field] = newValue;
            else event.preventDefault();
            break;
        default:
            data[field] = newValue;
            break;
    }

    isEditCd.value = true;

    if (data.rowKey) {
        modifiedRows.value.add(data.rowKey);
    }
};

const isPositiveInteger = (val) => {
    let str = String(val);

    str = str.trim();

    if (!str) {
        return false;
    }

    str = str.replace(/^0+/, '') || '0';
    var n = Math.floor(Number(str));

    return n !== Infinity && String(n) === str && n >= 0;
};

const saveObjDataCd = async () => {
    // 변경된 rowKey 목록 기반으로 실제 row 데이터 뽑기
    const changedList = objDataListCd.value.filter((item) => modifiedRows.value.has(item.rowKey));

    if (changedList.length === 0) {
        toast.add({ severity: 'info', summary: '변경된데이터가 없습니댜.', detail: 'Updated', life: 3000 });
        return;
    }

    try {
        for (const row of changedList) {
            await axios.put('/sys/cd/save', row);
        }
        modifiedRows.value.clear();
        toast.add({ severity: 'success', summary: 'Successful', detail: 'Updated', life: 3000 });
    } catch (error) {
        toast.add({ severity: 'warn', summary: 'failure', detail: 'Updated', life: 3000 });
    }

    dialogConfirmEditCd.value = false;
    isEditCd.value = false;
};

function openEditCd() {
    dialogConfirmEditCd.value = true;
}

const clearFilterCdGrp = () => {
    filtersCdGrp.value['global'].value = '';
};

const clearFilterCd = () => {
    filtersCd.value['global'].value = '';
};

function exportCSVCdGrp() {
    dtCdGrp.value.exportCSV();
}

function exportCSVCd() {
    dtCd.value.exportCSV();
}

function openNewCdGrp() {
    isEditMode.value = false;
    objDataCdGrp.value = {};
    submitted.value = false;
    dialogDetailCdGrp.value = true;
}

function hideDialogDetailCdGrp() {
    dialogDetailCdGrp.value = false;
    submitted.value = false;
}

function hideDialogDetailCd() {
    dialogDetailCd.value = false;
    submitted.value = false;
}

function openUpdateCdGrp(prod) {
    isEditMode.value = true;
    objDataCdGrp.value = { ...prod };
    dialogDetailCdGrp.value = true;
}

const saveCdGrp = async () => {
    const isUpdate = !!objDataCdGrp.value.rowKey;
    submitted.value = true;

    if (objDataCdGrp?.value.cdGrpNm?.trim()) {
        try {
            await axios.put('/sys/cdGrp/save', objDataCdGrp.value);
            toast.add({ severity: 'success', summary: 'Successful', detail: isUpdate ? 'Updated' : 'Created', life: 3000 });
            await fetchListCdGrp();
        } catch (error) {
            toast.add({ severity: 'warn', summary: 'failure', detail: isUpdate ? 'Updated' : 'Created', life: 3000 });
        }
        dialogDetailCdGrp.value = false;
        objDataCdGrp.value = {};
    }
};

function openDeleteCdGrp(prod) {
    objDataCdGrp.value = prod;
    dialogDeleteCdGrp.value = true;
}

//삭제
const deleteCdGrp = async () => {
    try {
        await axios.delete('/sys/cdGrp/delt', { data: objDataCdGrp.value });
        objDataListCdGrp.value = objDataListCdGrp.value.filter((val) => val.rowKey !== objDataCdGrp.value.rowKey);
        await fetchListCdGrp();
        toast.add({ severity: 'success', summary: 'Successful', detail: 'Delete', life: 3000 });
    } catch (error) {
        toast.add({ severity: 'warn', summary: 'failure', detail: 'Delete', life: 3000 });
    }

    dialogDeleteCdGrp.value = false;
};

function openNewCd() {
    isEditMode.value = false;
    objDataCd.value = {};
    submitted.value = false;
    dialogDetailCd.value = true;
}

const rgstObjDataCd = async () => {
    submitted.value = true;

    if (!objDataCd?.cd?.trim() || !objDataCd?.cdNm?.trim()) {
        toast.add({ severity: 'warn', summary: 'Warning', detail: 'Code와 Name을 입력해주세요.', life: 3000 });
        return;
    }

    // 중복 체크
    const isDuplicate = objDataListCd.value.some((item) => item.cd === objDataCd.cd.trim());
    if (isDuplicate) {
        toast.add({ severity: 'warn', summary: 'Duplicate', detail: '이미 존재하는 코드입니다.', life: 3000 });
        return;
    }

    if (objDataCd?.cd?.trim() && objDataCd?.cdNm?.trim()) {
        try {
            await axios.put('/sys/cd/save', objDataCd);
            toast.add({ severity: 'success', summary: 'Successful', detail: 'Create', life: 3000 });
        } catch (error) {
            toast.add({ severity: 'warn', summary: 'failure', detail: 'Create', life: 3000 });
        }
        dialogDetailCd.value = false;
        objDataCd.value = {};
        const params = {
            cdGrp: objDataCd.cdGrp
        };
        fetchCdList(params);
    }
};

function openDeleteCheckCd() {
    dialogDeleteCheckCd.value = true;
}

const deleteCheckObjDataListCd = async () => {
    const payload = {
        cdGrp: selectedObjDataListCd.value[0].cdGrp,
        rowKeys: selectedObjDataListCd.value.map((item) => item.rowKey)
    };
    //console.log('삭제 payload:', payload);
    // 예: { rowKeys: [101, 102, 103] }
    // objDataList에서 선택된 rowKey 제거
    objDataListCd.value = objDataListCd.value.filter((item) => !payload.rowKeys.includes(item.rowKey));

    try {
        await axios.delete('/sys/cd/deltList', { data: payload });
        toast.add({ severity: 'success', summary: 'Successful', detail: 'Deleted', life: 3000 });
    } catch (error) {
        toast.add({ severity: 'warn', summary: 'failure', detail: 'Deleted', life: 3000 });
    }
    dialogDetailCd.value = false;
    objDataCd.value = {};
    const params = {
        cdGrp: objDataCd.cdGrp
    };
    fetchCdList(params);

    dialogDeleteCheckCd.value = false;
    selectedObjDataListCd.value = []; // ✅ null 대신 빈 배열로 초기화
};

watch(
    selectedObjDataCdGrp,
    (newVal) => {
        objDataCd.cdGrp = newVal?.rowKey || '';
    },
    { immediate: true }
);

// 데이터가 변할 때마다 첫 번째 선택
watch(objDataListCdGrp, (newList) => {
    if (newList.length > 0) {
        selectedObjDataCdGrp.value = newList[0];
        onRowSelectCdGrp();
    } else {
        objDataListCd.value = [];
    }
});

// 필터링 결과가 변경될 때 첫 번째 행 자동 선택
const onFilterCdGrp = async (event) => {
    // event.filteredValue가 필터링된 리스트
    const filtered = event.filteredValue;
    await nextTick(); // DOM 렌더링 후 처리
    if (filtered?.length > 0) {
        selectedObjDataCdGrp.value = filtered[0];
        onRowSelectCdGrp();
    } else {
        objDataListCd.value = [];
        selectedObjDataCd.value = null;
    }
};

// // 필터링 결과가 변경될 때 첫 번째 행 자동 선택
// watch(
//     filteredListCdGrp,
//     async (newFiltered) => {
//         await nextTick(); // DataTable 렌더링 이후 처리
//         console.log('newFiltered', newFiltered);
//         if (newFiltered?.length > 0) {
//             selectedObjDataCdGrp.value = newFiltered[0];
//             onRowSelectCdGrp(); // 선택 후 처리
//         } else {
//             selectedObjDataCdGrp.value = null;
//         }
//     },
//     { immediate: true, deep: true }
// );
</script>
<template>
    <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12 xl:col-span-5 p-0 m-0">
            <div class="card min-h-[800px]">
                <Toolbar class="mb-2">
                    <template #start>
                        <div class="font-semibold text-xl">코드그룹</div>
                    </template>
                    <template #end>
                        <Button type="button" icon="pi pi-filter-slash" label="Clear" outlined @click="clearFilterCdGrp()" class="mr-2" />
                        <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSVCdGrp($event)" />
                    </template>
                </Toolbar>

                <DataTable
                    ref="dtCdGrp"
                    :value="objDataListCdGrp"
                    dataKey="rowKey"
                    v-model:selection="selectedObjDataCdGrp"
                    v-model:filteredValue="filteredListCdGrp"
                    @filter="onFilterCdGrp"
                    selectionMode="single"
                    :metaKeySelection="true"
                    @rowSelect="onRowSelectCdGrp"
                    :filters="filtersCdGrp"
                    :rows="10"
                    :paginator="true"
                    responsiveLayout="scroll"
                >
                    <template #header>
                        <div class="flex justify-between">
                            <div>
                                <Button label="New" icon="pi pi-plus" severity="contrast" class="mr-2" @click="openNewCdGrp" />
                            </div>
                            <IconField style="min-width: 8rem">
                                <InputIcon>
                                    <i class="pi pi-search" />
                                </InputIcon>
                                <InputText v-model="filtersCdGrp['global'].value" placeholder="Keyword Search" class="mr-2" />
                            </IconField>
                        </div>
                    </template>

                    <Column field="cdGrp" header="코드그룹" :sortable="true" style="width: 25%"></Column>
                    <Column field="cdGrpNm" header="코드그룹명" :sortable="true" style="width: 30%"></Column>
                    <Column field="expnVal" header="확장값" :sortable="true" style="width: 20%"></Column>
                    <Column header="수정/삭제" :exportable="false" style="min-width: 8rem">
                        <template #body="slotProps">
                            <div class="flex gap-1 items-center h-6">
                                <Button icon="pi pi-pencil" outlined rounded class="p-1 text-sm mr-2" @click="openUpdateCdGrp(slotProps.data)" />
                                <Button icon="pi pi-trash" outlined rounded class="p-1 text-sm" severity="danger" @click="openDeleteCdGrp(slotProps.data)" />
                            </div>
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>
        <div class="col-span-12 xl:col-span-7">
            <div class="card min-h-[800px]">
                <Toolbar class="mb-2">
                    <template #start>
                        <div class="font-semibold text-xl">코드</div>
                    </template>
                    <template #end>
                        <Button type="button" icon="pi pi-filter-slash" label="Clear" outlined @click="clearFilterCd()" class="mr-2" />
                        <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSVCd($event)" />
                    </template>
                </Toolbar>
                <DataTable
                    ref="dtCd"
                    :value="objDataListCd"
                    editMode="cell"
                    @cell-edit-complete="onCellEditComplete"
                    dataKey="rowKey"
                    v-model:selection="selectedObjDataListCd"
                    v-if="columns && columns.length"
                    :filters="filtersCd"
                    :rows="10"
                    :paginator="true"
                    responsiveLayout="scroll"
                    :pt="{
                        table: { style: 'min-width: 30rem' },
                        column: {
                            bodycell: ({ state }) => ({
                                class: [{ '!py-0': state['d_editing'] }]
                            })
                        }
                    }"
                >
                    <template #header>
                        <div class="flex justify-between">
                            <div>
                                <Button label="New" icon="pi pi-plus" severity="contrast" class="mr-2" @click="openNewCd" :disabled="!isSelectedCdGrp" />
                                <Button label="Save" icon="pi pi-check" severity="success" class="mr-2" @click="openEditCd" :disabled="!isEditCd" />
                                <Button label="Delete" icon="pi pi-trash" severity="danger" @click="openDeleteCheckCd" :disabled="!selectedObjDataListCd || !selectedObjDataListCd.length" />
                            </div>
                            <IconField style="min-width: 8rem">
                                <InputIcon>
                                    <i class="pi pi-search" />
                                </InputIcon>
                                <InputText v-model="filtersCd['global'].value" placeholder="Keyword Search" class="mr-2" />
                            </IconField>
                        </div>
                    </template>
                    <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>

                    <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" :style="{ width: col.width }">
                        <template #editor="{ data, field }">
                            <template v-if="col.edit">
                                <template v-if="col.type == 'select'">
                                    <Select v-model="data[field]" :options="selectYn" optionLabel="label" optionValue="value" placeholder="Select" fluid> </Select>
                                </template>
                                <template v-else-if="col.type == 'num'">
                                    <InputNumber v-model.number="data[field]" autofocus fluid :min="0" :max="100" />
                                </template>
                                <template v-else>
                                    <InputText v-model="data[field]" autofocus fluid />
                                </template>
                            </template>
                            <template v-else>
                                <span>{{ data[field] }}</span>
                            </template>
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>
        <Dialog v-model:visible="dialogDetailCdGrp" :style="{ width: '400px' }" header="Details" :modal="true">
            <div class="flex flex-col gap-6">
                <div class="flex items-center grid grid-cols-2 gap-4">
                    <div>
                        <label for="cdGrp" class="block font-bold mb-3">코드그룹</label>
                        <InputText id="cdGrp" v-model.trim="objDataCdGrp.cdGrp" :disabled="true" />
                    </div>
                    <div>
                        <label for="expnVal" class="block font-bold mb-3">확장값</label>
                        <InputText id="expnVal" v-model.trim="objDataCdGrp.expnVal" />
                    </div>
                </div>
                <div class="flex items-center grid gap-4">
                    <div>
                        <label for="cdGrpNm" class="block font-bold mb-3">코드그룹명</label>
                        <InputText id="cdGrpNm" v-model.trim="objDataCdGrp.cdGrpNm" required="true" autofocus :invalid="submitted && !objDataCdGrp.cdGrpNm" fluid />
                        <small v-if="submitted && !objDataCdGrp.cdNm" class="text-red-500">코드그룹명 is required.</small>
                    </div>
                </div>
                <div class="flex items-center grid gap-4">
                    <div>
                        <label for="remk" class="block font-bold mb-3">비고</label>
                        <Textarea id="remk" v-model="objDataCd.remk" rows="2" cols="20" fluid />
                    </div>
                </div>
            </div>

            <template #footer>
                <Button label="Cancel" icon="pi pi-times" text @click="hideDialogDetailCdGrp" />
                <Button label="Save" icon="pi pi-check" @click="saveCdGrp" />
            </template>
        </Dialog>

        <Dialog v-model:visible="dialogDeleteCdGrp" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="objDataCdGrp"
                    >Are you sure you want to delete <b>{{ objDataCdGrp.cdGrpNm }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="dialogDeleteCdGrp = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteCdGrp" />
            </template>
        </Dialog>

        <Dialog v-model:visible="dialogDetailCd" :style="{ width: '400px' }" header="Details" :modal="true">
            <div class="flex flex-col gap-6">
                <div class="flex items-center grid grid-cols-2 gap-4">
                    <div>
                        <label for="cdGrp" class="block font-bold mb-3">코드그룹</label>
                        <InputText id="cdGrp" v-model="objDataCd.cdGrp" :disabled="true" />
                    </div>
                    <div>
                        <label for="cd" class="block font-bold mb-3">코드</label>
                        <InputText id="cd" v-model.trim="objDataCd.cd" />
                        <small v-if="submitted && !objDataCd.cd" class="text-red-500">코드 is required.</small>
                    </div>
                </div>
                <div class="flex items-center grid gap-4">
                    <div>
                        <label for="cdNm" class="block font-bold mb-3">코드명</label>
                        <InputText id="cdNm" v-model.trim="objDataCd.cdNm" required="true" autofocus :invalid="submitted && !objDataCd.cdNm" fluid />
                        <small v-if="submitted && !objDataCd.cdNm" class="text-red-500">코드그룹명 is required.</small>
                    </div>
                </div>
                <div class="flex items-center grid grid-cols-2 gap-4">
                    <div>
                        <label for="upCd" class="block font-bold mb-3">상위코드</label>
                        <InputText id="upCd" v-model.trim="objDataCd.upCd" fluid />
                    </div>
                    <div>
                        <label for="expnVal" class="block font-bold mb-3">확장값</label>
                        <InputText id="expnVal" v-model.trim="objDataCd.expnVal" />
                    </div>
                </div>
                <div class="flex items-center grid grid-cols-2 gap-4">
                    <div>
                        <label for="sortNo" class="block font-bold mb-3">정렬번호</label>
                        <InputNumber v-keyfilter.num placeholder="정렬번호" v-model="objDataCd.sortNo" :min="0" :max="100" />
                    </div>
                    <div>
                        <label for="useYn" class="block font-bold mb-3">사용여부</label>
                        <CodeCombo ref="delYn" v-model="objDataCd.useYn" type="radio" :params="{ paramOne: 'C0007' }" label-key="name" value-key="value" defaultValue="Y" name="사용여부" :columns="2" :colspans="2" />
                    </div>
                </div>
                <div class="flex items-center grid gap-4">
                    <div>
                        <label for="remk" class="block font-bold mb-3">비고</label>
                        <Textarea id="remk" v-model="objDataCd.remk" rows="2" cols="20" fluid />
                    </div>
                </div>
            </div>

            <template #footer>
                <Button label="Cancel" icon="pi pi-times" text @click="hideDialogDetailCd" />
                <Button label="Save" icon="pi pi-check" @click="rgstObjDataCd" />
            </template>
        </Dialog>

        <Dialog v-model:visible="dialogConfirmEditCd" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="modifiedRows">Are you sure you want to save the modified Data?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="dialogConfirmEditCd = false" />
                <Button label="Yes" icon="pi pi-check" text @click="saveObjDataCd" />
            </template>
        </Dialog>

        <Dialog v-model:visible="dialogDeleteCheckCd" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="selectedObjDataListCd">Are you sure you want to delete the selected Data?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="dialogDeleteCheckCd = false" />
                <Button label="Yes" icon="pi pi-check" text @click="deleteCheckObjDataListCd" />
            </template>
        </Dialog>
    </div>
</template>
