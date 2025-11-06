import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
	selector: 'app-task-list',
	standalone: true,
	imports: [CommonModule, ReactiveFormsModule,MatDatepickerModule, MatInputModule, MatNativeDateModule, MatFormFieldModule],
	templateUrl: './task-list.component.html',
	styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {



	tasks: Task[] = [];
	isEdit = false;
	taskForm: any;
	public submitted: boolean = false;


	constructor(private fb: FormBuilder, private taskService: TaskService, private router: Router) { }

	ngOnInit() {
		this.setForm();
		this.taskService.loadTasks().subscribe((data: any) => this.tasks = data);
	}

	setForm() {
		this.taskForm = this.fb.group({
			id: [null],
			title: ['', Validators.required],
			description: ['', Validators.required],
			deadline: ['', Validators.required],
			status: ['Pending', Validators.required]
		});
	}

	get f() {
		return this.taskForm.controls;
	  }

	onSubmit() {
		this.submitted = true;
		if (this.taskForm.invalid) {
			return;
		}

		const formValue = this.taskForm.value as Task;

		if (this.isEdit) {
			this.taskService.updateTask(formValue);
			this.isEdit = false;
		} else {
			this.taskService.addTask(formValue);
		}

		this.tasks = this.taskService.getTasks();
		this.taskForm.reset({ status: 'Pending' });
		this.submitted = false;
	}

	editTask(task: Task) {
		this.isEdit = true;
		this.taskForm.patchValue(task);
	}

	deleteTask(id: any) {
		if (confirm('Are you sure to delete this task?')) {
			this.taskService.deleteTask(id);
			this.tasks = this.taskService.getTasks();
		}
	}

	cancelEdit() {
		this.isEdit = false;
		this.taskForm.reset({ status: 'Pending' });
	}

	getTaskDetails(id: any) {
		this.router.navigate(['/tasks', id]);
	}
}


