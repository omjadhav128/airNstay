import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router'; 

import { RaiseTicketDataService } from '../raise-ticket-data.service'; 
import SupportTicket from '../SupportTicket'; 
import { AuthenticationService } from '../authentication.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-support-dashboard',
  standalone : false,
  templateUrl: './support-dashboard.component.html',
  styleUrls: ['./support-dashboard.component.css']
})
export class SupportDashboardComponent implements OnInit {

  SupportTicketData: SupportTicket[] = []; 
  FilteredTicketData: SupportTicket[] = [];

  currentAgentID: string = ''; 

  constructor(
    private ticketService: RaiseTicketDataService,
    private router: Router,
    private auth : AuthenticationService,
    private toastService : ToastService
  ) { }

  ngOnInit() {
    this.currentAgentID = localStorage.getItem('userID') || '';
    this.getAssignedTickets();
  }

  getAssignedTickets() {
    console.log("Fetching assigned tickets for agent:", this.currentAgentID);

    this.ticketService.getTicketsByAgentId(this.currentAgentID).subscribe({
      next: (response: HttpResponse<any>) => {
        if (response.status === 200 && response.body) {
          this.SupportTicketData = response.body.map((ticket: any) => ({
            ...ticket,

            completed: ticket.status === 'Completed'
          }));
        } else {
          console.log("Error Fetching Data or Empty Response");
        }
      },
      error: (err) => console.error('Error fetching tickets:', err)
    });
  }

  completeTicket(ticket: any) {

    this.ticketService.completeTicket(ticket.ticketId).subscribe({
      next: () => {
        ticket.status = 'Completed';
        ticket.completed = true;
        console.log(`Ticket ${ticket.ticketId} completed successfully.`);
      },
      error: err => {
        this.toastService.showError(err.error);
      }
    });
  }

  logout() {
    console.log("Logging out agent:", this.currentAgentID);
    this.auth.logout();
  }
}