// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';
// import { CommentNode } from '../models/comment.model';

// const COMMENTS_KEY = 'task_comments';

// @Injectable({ providedIn: 'root' })
// export class CommentService {
// 	private readonly comments$ = new BehaviorSubject<CommentNode[] | null>(null);

// 	private ensureLoaded(): CommentNode[] {
// 		const val = this.comments$.value;
// 		if (val) return val;
// 		const stored = localStorage.getItem(COMMENTS_KEY);
// 		const parsed: CommentNode[] = stored ? JSON.parse(stored) : [];
// 		this.comments$.next(parsed);
// 		return parsed;
// 	}

// 	getByTask(taskId: string): CommentNode[] {
// 		return this.ensureLoaded().filter(c => c.taskId === taskId);
// 	}

// 	add(taskId: string, content: string, author: string, parentId: string | null = null): void {
// 		const list = this.ensureLoaded();
// 		const node: CommentNode = {
// 			id: crypto.randomUUID(),
// 			taskId,
// 			parentId,
// 			author,
// 			content,
// 			createdAt: new Date().toISOString()
// 		};
// 		const next = [node, ...list];
// 		this.set(next);
// 	}

// 	delete(id: string): void {
// 		const list = this.ensureLoaded();
// 		const idsToRemove = new Set<string>();
// 		// collect subtree ids
// 		const map = new Map<string, CommentNode[]>(list.reduce((acc, c) => {
// 			const arr = acc.get(c.parentId ?? '') ?? [];
// 			arr.push(c);
// 			acc.set(c.parentId ?? '', arr);
// 			return acc;
// 		}, new Map<string, CommentNode[]>())) as Map<string, CommentNode[]>;
// 		const dfs = (cur: string) => {
// 			idsToRemove.add(cur);
// 			(map.get(cur) ?? []).forEach(ch => dfs(ch.id));
// 		};
// 		dfs(id);
// 		this.set(list.filter(c => !idsToRemove.has(c.id)));
// 	}

// 	private set(list: CommentNode[]): void {
// 		this.comments$.next(list);
// 		localStorage.setItem(COMMENTS_KEY, JSON.stringify(list));
// 	}
// }


