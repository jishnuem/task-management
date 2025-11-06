import { CommonModule } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
	selector: 'app-task-list',
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule],
	templateUrl: './task-list.component.html',
	styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
	private readonly taskService = inject(TaskService);
	private readonly fb = inject(FormBuilder);

	readonly statuses: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];

	tasks = signal<Task[]>([]);
	editingTaskId = signal<string | null>(null);

	form = this.fb.group({
		title: ['', [Validators.required, Validators.maxLength(120)]],
		description: ['', [Validators.required, Validators.maxLength(500)]],
		deadline: ['', Validators.required],
		status: ['Pending' as TaskStatus, Validators.required]
	});

	constructor() {
		this.taskService.getTasks().subscribe(list => this.tasks.set(list));
	}

	get isEditing(): boolean {
		return this.editingTaskId() !== null;
	}

	startAdd(): void {
		this.editingTaskId.set(null);
		this.form.reset({ title: '', description: '', deadline: '', status: 'Pending' });
	}

	startEdit(task: Task): void {
		this.editingTaskId.set(task.id);
		this.form.reset({
			title: task.title,
			description: task.description,
			deadline: task.deadline,
			status: task.status
		});
	}

	save(): void {
		if (this.form.invalid) return;
		const value = this.form.getRawValue();
		if (this.editingTaskId()) {
			const updated: Task = { id: this.editingTaskId()!, ...(value as any) };
			this.taskService.updateTask(updated);
		} else {
			this.taskService.addTask(value as any);
		}
		this.taskService.getTasks().subscribe(list => this.tasks.set(list));
		this.cancel();
	}

	delete(task: Task): void {
		this.taskService.deleteTask(task.id);
		this.taskService.getTasks().subscribe(list => this.tasks.set(list));
		if (this.editingTaskId() === task.id) this.cancel();
	}

	cancel(): void {
		this.editingTaskId.set(null);
		this.form.reset({ title: '', description: '', deadline: '', status: 'Pending' });
	}
}


