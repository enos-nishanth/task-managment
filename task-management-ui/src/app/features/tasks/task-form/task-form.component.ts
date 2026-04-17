import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm implements OnInit {
  taskForm!: FormGroup;
  isEditMode = false;
  taskId!: number;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      isCompleted: [false]
    });

    this.taskId = this.route.snapshot.params['id'];
    if (this.taskId) {
      this.isEditMode = true;
      this.taskService.getById(this.taskId).subscribe(task => {
        this.taskForm.patchValue(task);
      });
    }
  }

  submit(): void {
    if (this.taskForm.invalid) return;

    const payload = this.taskForm.value;

    if (this.isEditMode) {
      this.taskService.update(this.taskId, payload).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    } else {
      this.taskService.create(payload).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}