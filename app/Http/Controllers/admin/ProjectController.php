<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return inertia('admin/project/page', compact('projects'));
    }

    public function create()
    {
        return inertia('admin/project/create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'tech_stack' => 'required|string|max:255',
            'cover_url' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'url' => 'nullable|url',
            'status' => 'required|in:publish,draft',
        ]);
        $coverPath = $request->file('cover_url')->store('projects/covers', 'public');

        Project::create([
            'name' => $request->name,
            'description' => $request->description,
            'tech_stack' => $request->tech_stack,
            'cover_url' => $coverPath,
            'url' => $request->url,
            'status' => $request->status,
            'sort_order' => (Project::max('sort_order') ?? 0) + 1,
        ]);

        flash('Project successfully created.');

        return redirect(route('projects.index'));
    }

    public function edit($id)
    {
        $project = Project::findOrFail($id);

        return inertia('admin/project/edit', compact('project'));
    }

    public function update(Request $request, $id)
    {
        $project = Project::findOrFail($id);
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'tech_stack' => 'required|string|max:255',
            'cover_url' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'url' => 'nullable|url',
            'status' => 'required|in:publish,draft',
        ]);

        if ($request->hasFile('cover_url')) {

            if ($project->cover_url && Storage::disk('public')->exists($project->cover_url)) {
                Storage::disk('public')->delete($project->cover_url);
            }

            $coverPath = $request->file('cover_url')->store('projects/covers', 'public');
        } else {
            $coverPath = $project->cover_url;
        }

        $project->update([
            'name' => $request->name,
            'description' => $request->description,
            'tech_stack' => $request->tech_stack,
            'cover_url' => $coverPath,
            'url' => $request->url,
            'status' => $request->status,
        ]);

        flash('Project successfully updated.');

        return redirect(route('projects.index'));
    }

    public function destroy($id)
    {
        Project::whereId($id)->delete();
        flash('Project successfully deleted.');

        return back();
    }

    public function reorder(Request $request)
    {
        $projectIds = $request->validate([
            'project_ids' => ['required', 'array'],
            'project_ids.*' => ['required', 'integer', 'distinct', 'exists:projects,id'],
        ])['project_ids'];

        DB::transaction(function () use ($projectIds) {
            $currentIds = Project::query()->lockForUpdate()->pluck('id')->all();

            if (
                count($currentIds) !== count($projectIds) ||
                array_diff($currentIds, $projectIds) ||
                array_diff($projectIds, $currentIds)
            ) {
                throw ValidationException::withMessages([
                    'project_ids' => 'The project list changed. Reload the page and try again.',
                ]);
            }

            foreach ($projectIds as $position => $projectId) {
                Project::whereKey($projectId)->update(['sort_order' => $position + 1]);
            }
        });

        flash('Project order saved.');

        return back();
    }
}
