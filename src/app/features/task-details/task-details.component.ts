import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { QuillModule } from 'ngx-quill';
import { CommentComponent } from '../comment/comment.component';

@Component({
	selector: 'app-task-details',
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule, RouterLink, FormsModule, QuillModule, CommentComponent ],
	templateUrl: './task-details.component.html',
	styleUrl: './task-details.component.scss'
})
export class TaskDetailsComponent implements OnInit {

	task!: any;
	comments: Comment[] = [];
	newCommentText = '';
	replyTextMap: any = {};

	constructor(private route: ActivatedRoute, private taskService: TaskService) { }

	ngOnInit() {
		const id = Number(this.route.snapshot.paramMap.get('id'));
		const task = this.taskService.getTaskById(id);
		if (task) {
			this.task = task;
			this.comments = this.taskService.getCommentsByTask(id);
		}
	}

	addComment() {
		if (!this.newCommentText.trim()) return;
		this.taskService.addComment(this.task.id, this.newCommentText, 'User');
		this.newCommentText = '';
		this.comments = this.taskService.getCommentsByTask(this.task.id);
	}

	replyToComment(parentId: number) {
		const text = this.replyTextMap[parentId];
		if (!text?.trim()) return;

		this.taskService.addComment(this.task.id, text, 'User', parentId);
		this.replyTextMap[parentId] = '';
	}
}


