import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { CommentService } from '../../services/comment.service';
import { NgxEditorModule, Editor, Toolbar } from 'ngx-editor';
import { CommentNode } from '../../models/comment.model';

@Component({
	selector: 'app-task-details',
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule, RouterLink, NgxEditorModule],
	templateUrl: './task-details.component.html',
	styleUrl: './task-details.component.scss'
})
export class TaskDetailsComponent implements OnInit {
	private readonly route = inject(ActivatedRoute);
	private readonly router = inject(Router);
	private readonly fb = inject(FormBuilder);
	private readonly taskService = inject(TaskService);
	private readonly commentService = inject(CommentService);

	editor!: Editor;
	toolbar: Toolbar = [
		['bold', 'italic', 'underline'],
		[{ list: 'bullet' }]
	];

	statuses: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
	currentTask = signal<Task | null>(null);
	comments = signal<CommentNode[]>([]);

	form = this.fb.group({
		title: ['', [Validators.required, Validators.maxLength(120)]],
		description: [''],
		deadline: ['', Validators.required],
		status: ['Pending' as TaskStatus, Validators.required]
	});

	newCommentAuthor = this.fb.control('');
	newCommentContent = this.fb.control('');

	ngOnInit(): void {
		this.editor = new Editor();
		const id = this.route.snapshot.paramMap.get('id');
		if (!id) {
			this.router.navigateByUrl('/');
			return;
		}
		this.taskService.getTasks().subscribe(list => {
			const found = list.find(t => t.id === id) ?? null;
			this.currentTask.set(found);
			if (found) {
				this.form.reset({
					title: found.title,
					description: found.description,
					deadline: found.deadline,
					status: found.status
				});
				this.comments.set(this.commentService.getByTask(found.id));
			}
		});
	}

	save(): void {
		if (this.form.invalid || !this.currentTask()) return;
		const updated: Task = { id: this.currentTask()!.id, ...(this.form.getRawValue() as any) };
		this.taskService.updateTask(updated);
		this.currentTask.set(updated);
	}

	addComment(parentId: string | null = null): void {
		if (!this.currentTask()) return;
		const author = (this.newCommentAuthor.value || 'Anonymous').toString();
		const content = (this.newCommentContent.value || '').toString();
		if (!content.trim()) return;
		this.commentService.add(this.currentTask()!.id, content, author, parentId);
		this.comments.set(this.commentService.getByTask(this.currentTask()!.id));
		this.newCommentContent.set('');
	}

	deleteComment(id: string): void {
		if (!this.currentTask()) return;
		this.commentService.delete(id);
		this.comments.set(this.commentService.getByTask(this.currentTask()!.id));
	}

	ngOnDestroy(): void {
		this.editor?.destroy();
	}
}


