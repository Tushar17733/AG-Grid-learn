import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { MatDialog } from '@angular/material/dialog';
import { EditDialogComponent } from '../edit-dialog/edit-dialog.component';
import { Product } from '../models/interface.model';

@Component({
  selector: 'app-actionbutton',
  templateUrl: './actionbutton.component.html',
  styleUrls: ['./actionbutton.component.css']
})
export class ActionbuttonComponent {

  
  private params!: ICellRendererParams<Product>;

  constructor(private dialog: MatDialog) {}

   agInit(params: ICellRendererParams<Product>): void {
    this.params = params;
  }

  refresh(): boolean {
    return false;
  }

  onEdit() {

    const dialogRef = this.dialog.open(EditDialogComponent, {
      width: '500px',
      data: this.params.data
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {

        // update row data
        const updatedData = {
          ...this.params.data,
          ...result
        };

        this.params.api.applyTransaction({
          update: [updatedData]
        });
        this.params.node.setData(updatedData);
      }
    });

    const rowIndex = this.params.node?.rowIndex;

    if (rowIndex != null) {
      this.params.api.startEditingCell({
        rowIndex: rowIndex,
        colKey: 'id'
      });
    }
  }

  onDelete() {
    
    if (this.params.data) {
      this.params.api.applyTransaction({
      remove: [this.params.data]
    });
    }
  }
}



