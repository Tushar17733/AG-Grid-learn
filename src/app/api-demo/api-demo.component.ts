import { Component, OnInit } from '@angular/core';

import { Observable } from 'rxjs';
import { Product } from '../models/interface.model';
import { ColDef, ColGroupDef, ICellRenderer, ICellRendererParams } from 'ag-grid-community';
import { ServiceService } from '../services/service.service';
import { ActionbuttonComponent } from '../actionbutton/actionbutton.component';

@Component({
  selector: 'app-api-demo',
  templateUrl: './api-demo.component.html',
  styleUrls: ['./api-demo.component.css']
})
export class ApiDemoComponent implements OnInit {
  
  products!: Product[];
  rowData!: Product[];
  columnDefs!: (ColDef | ColGroupDef)[];
  defaultColDef!: ColDef;

  constructor(private service: ServiceService){
    
    // Column Definitions
    this.columnDefs = [
      {
        headerName: 'ID',
        field: 'id',
        checkboxSelection: true,         // show checkbox in each row
        headerCheckboxSelection: true,   // show checkbox in header to select all
        headerCheckboxSelectionFilteredOnly: true, // optional: selects only filtered rows
        suppressSizeToFit: true,
        sortable: true, 
        filter: true,
        flex: 0, // override default flex
        width: 110
      },

      {
        headerName: 'Product Info',
        children: [
          { columnGroupShow: "closed", headerName: 'Title', field: 'title', width: 150 },
          { columnGroupShow: "open", headerName: 'Category', field: 'category' },
          { columnGroupShow: "open", headerName: 'Brand', field: 'brand' }

        ]
      },

      {
        headerName: 'Price ($)',
        field: 'price',
        sortable: true,
        valueFormatter: params => '$ ' + params.value
      },

      {
        headerName: 'Discount %',
        field: 'discountPercentage',
        valueFormatter: params => params.value + " %"
      },

      {
        headerName: 'Product Images',
        children: [

          // ✅ Thumbnail Image Column
          {
            columnGroupShow: "closed",
            headerName: 'Thumbnail',
            field: 'thumbnail',
            cellRenderer: (params: ICellRendererParams<Product>) => {
              if (!params.value) return '';

              return `<img 
                    src="${params.value}" 
                    style="width:50px;height:50px;object-fit:cover;border-radius:4px;" 
                    />`;
            },
            width: 120
          },

          // ✅ Images
          {
            columnGroupShow: "open",
            headerName: 'Product Images',
            field: 'images',
            cellRenderer: (params: any) => {
              if (!params.value || params.value.length === 0) return '';

              // Loop through all images and return HTML
              return params.value
                .map((imgUrl: string) =>
                  `<img src="${imgUrl}" alt="Product Image" 
                style="width: 50px; height: 50px; object-fit: cover; margin-right: 2px; border-radius: 4px;" />`
                )
                .join('');
            },
            autoHeight: true,
            flex: 1.5,
            sortable: false,
            filter: false
          },
        ]
      },

      {
        headerName: 'Reviews & Ratting',
        children: [

          {
            columnGroupShow: "closed",
            headerName: 'Rating', field: 'rating',
            width: 120,
            cellRenderer: (params: any) => {
              const stars = '★'.repeat(Math.round(params.value)) + '☆'.repeat(5 - Math.round(params.value));
              return `<span style="color: orange;">${stars}</span>`;
            }
          },

          // ✅ Reviews Count Column
          {
            columnGroupShow: "closed",
            headerName: 'Reviews',
            valueGetter: (params) => params.data?.reviews?.length ?? 0,
            width: 110
          },

          // ✅ First Reviewer Name
          {
            columnGroupShow: "open",
            headerName: 'First Reviewer',
            valueGetter: (params) =>
              params.data?.reviews?.[0]?.reviewerName ?? 'N/A',
            width: 200,

          },

          // ✅ Second Reviewer Name
          {
            columnGroupShow: "open",
            headerName: 'Second Reviewer',
            valueGetter: (params) =>
              params.data?.reviews?.[1]?.reviewerName ?? 'N/A',
            width: 200,

          },

          // ✅ Third Reviewer Name
          {
            columnGroupShow: "open",
            headerName: 'Third Reviewer',
            valueGetter: (params) =>
              params.data?.reviews?.[2]?.reviewerName ?? 'N/A',
            width: 200,

          },
        ]
      },

      {
        headerName: 'Actions',
        field: "button",
        cellRenderer: ActionbuttonComponent,
        width: 220,
        autoHeight: true,
        pinned: 'right',
        sortable: false,
        filter: false,
        resizable: false
      }
    ];

    this.defaultColDef = {
      filter: true,
      // resizable: true,
      suppressMovable: true,
      flex: 1
    };
  }
 
  ngOnInit(): void {
    this.service.getProducts().subscribe(data =>{
      this.rowData = data;
      this.products = data;
    });
  }

     

}
