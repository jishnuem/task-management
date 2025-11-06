import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, of, switchMap, tap } from 'rxjs';
import { Task } from '../models/task.model';

const STORAGE_KEY = 'tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
	private tasks: Task[] = [];
	private comments: any[] = [];
	private dataUrl = 'assets/tasks.json';
	private storageKey = 'taskList';

	constructor(private http: HttpClient) { }

	loadTasks(): Observable<Task[]> {
		const stored = sessionStorage.getItem(this.storageKey);

		if (stored) {
			this.tasks = JSON.parse(stored);
			return of(this.tasks); // return as observable
		}

		return this.http.get<Task[]>(this.dataUrl).pipe(
			map((data) => {
				this.tasks = data;
				this.saveToStorage();
				return data;
			})
		);
	}

	getTasks(): Task[] {
		return this.tasks;
	}

	addTask(task: any) {
		task.id = this.tasks.length ? Math.max(...this.tasks.map(t => Number(t.id))) + 1 : 1;
		this.tasks.push(task);
		this.saveToStorage();
	}

	updateTask(task: Task) {
		const index = this.tasks.findIndex(t => t.id === task.id);
		if (index > -1) {
			this.tasks[index] = task;
			this.saveToStorage();
		}
	}

	deleteTask(id: any) {
		this.tasks = this.tasks.filter(t => t.id !== id);
		this.saveToStorage();
	}

	private saveToStorage() {
		sessionStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
	}


	getTaskById(id: any) {
		return this.tasks.find(t => t.id === id);
	}



	getCommentsByTask(taskId: any): any[] {
		return this.comments.filter(c => c.taskId === taskId && !c.parentId);
	}

	addComment(taskId: any, text: string, author: string, parentId?: number) {
		const newComment: any = {
			id: this.comments.length + 1,
			taskId,
			text,
			author,
			timestamp: new Date(),
			replies: []
		};

		if (parentId) {
			const parent = this.findCommentById(parentId, this.comments);
			if (parent) {
				parent.replies = parent.replies || [];
				parent.replies.push(newComment);
			}
		} else {
			this.comments.push(newComment);
		}
	}

	private findCommentById(id: number, comments: any[]): any {
		for (const c of comments) {
			if (c.id === id) return c;
			if (c.replies?.length) {
				const found = this.findCommentById(id, c.replies);
				if (found) return found;
			}
		}
		return undefined;
	}
}


