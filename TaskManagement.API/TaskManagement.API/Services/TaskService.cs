using TaskManagement.API.DTOs;
using TaskManagement.API.Models;
using TaskManagement.API.Repositories;

namespace TaskManagement.API.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _repository;

        public TaskService(ITaskRepository repository)
        {
            _repository = repository;
        }

        public Task<IEnumerable<TaskItem>> GetAllTasksAsync() =>
            _repository.GetAllAsync();

        public Task<TaskItem?> GetTaskByIdAsync(int id) =>
            _repository.GetByIdAsync(id);

        public async Task<TaskItem> CreateTaskAsync(TaskDto dto)
        {
            var task = new TaskItem
            {
                Title = dto.Title,
                Description = dto.Description,
                IsCompleted = dto.IsCompleted,
                CreatedAt = DateTime.UtcNow
            };
            return await _repository.CreateAsync(task);
        }

        public async Task<TaskItem?> UpdateTaskAsync(int id, TaskDto dto)
        {
            var task = new TaskItem
            {
                Title = dto.Title,
                Description = dto.Description,
                IsCompleted = dto.IsCompleted
            };
            return await _repository.UpdateAsync(id, task);
        }

        public Task<bool> DeleteTaskAsync(int id) =>
            _repository.DeleteAsync(id);
    }
}