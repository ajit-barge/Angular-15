import { Component, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {

  @ViewChild('logoutTpl') logoutTpl!: TemplateRef<any>;
  private logoutDialogRef: MatDialogRef<any> | null = null;

  constructor(private auth: AuthService, private router: Router, private dialog: MatDialog) { }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  confirmLogout() {
    if (this.logoutDialogRef) return;
    this.logoutDialogRef = this.dialog.open(this.logoutTpl, { disableClose: true });
  }

  onConfirm() {
    this.logout();
    this.closeDialog();
  }

  onCancel() {
    this.closeDialog();
  }

  private closeDialog() {
    try { this.logoutDialogRef?.close(); } catch (e) { }
    this.logoutDialogRef = null;
  }

}
