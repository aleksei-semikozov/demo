import { type DataGridTypes, DataGrid as DxDataGrid, Column as DxColumn } from 'devextreme-react/data-grid'

const DataGrid = ({ dataSource }: DataGridTypes.Properties) => {
    return (
        <DxDataGrid
            dataSource={dataSource}
            showBorders={true}
            columnAutoWidth={true}
        >
            <DxColumn dataField="name" caption="Name" />
            <DxColumn dataField="email" caption="Email" />
            <DxColumn dataField="phone" caption="Phone" />
            <DxColumn dataField="company" caption="Company" />
        </DxDataGrid>
    )

}

export default DataGrid