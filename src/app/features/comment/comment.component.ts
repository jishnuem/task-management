import { Component, Input } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comment.component.html',
  styleUrl: './comment.component.scss'
})
export class CommentComponent {

  @Input() comment!: any;
  @Input() taskId!: any;
  replyText = '';

  constructor(private taskService: TaskService) {}

  addReply() {
    if (!this.replyText.trim()) return;
    this.taskService.addComment(this.taskId, this.replyText, 'User', this.comment.id);
    this.replyText = '';
  }

  getAvatarUrl(author: string): string {
    const encodedName = encodeURIComponent(author);
    return `https://ui-avatars.com/api/?name=${encodedName}&size=64&background=4fc3f7&color=fff&bold=true&rounded=true`;
  }

}
