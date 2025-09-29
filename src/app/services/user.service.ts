import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
    private usersUrl = 'data/users.json';
    private _users$ = new BehaviorSubject<User[]>([]);
    readonly users$ = this._users$.asObservable();

    constructor(private http: HttpClient) { }

    fetchUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.usersUrl).pipe(
            tap(users => this._users$.next(users))
        );
    }

    toggleUser(id: number) {
        const updated = this._users$.getValue().map(u =>
            u.id === id ? { ...u, active: !u.active } : u
        );
        this._users$.next(updated);
    }
}