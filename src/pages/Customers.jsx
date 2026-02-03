import React from "react";
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Page,
  Selection,
  Inject,
  Edit,
  Toolbar,
  Sort,
  Filter,
} from "@syncfusion/ej2-react-grids";

import { customersData, customersGrid } from "../data/dummy";
import { Header } from "../components";

function Customers() {
  const selectionsettings = { persistSelection: true };
  const toolbarOptions = ["Delete"];
  const editing = { allowDeleting: true, allowEditing: true };
  return (
    <div className="m-2 md:m-7 mt-20 p-2 md:p-10 dark:bg-secondary-dark-bg  bg-white rounded-3xl z-0">
      <Header title="Customers" category="Page" />
      <GridComponent
        enableHover={false}
        dataSource={customersData}
        allowPaging
        allowSorting
        toolbar={toolbarOptions}
        editSettings={editing}
        searchSettings={selectionsettings}
        pageSettings={{ pageCount: 5 }}
      >
        <ColumnsDirective>
          {customersGrid.map((item, index) => (
            <ColumnDirective key={index} {...item} />
          ))}
        </ColumnsDirective>
        <Inject services={[Page, Selection, Filter, Sort, Edit, Toolbar]} />
      </GridComponent>
    </div>
  );
}

export default Customers;
