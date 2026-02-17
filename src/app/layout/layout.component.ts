import { Component } from '@angular/core';
import { SidebarComponent } from "./sidebar/sidebar.component";
import { Header } from "./header/header.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-layout',
  imports: [SidebarComponent, Header, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class LayoutComponent {

}
