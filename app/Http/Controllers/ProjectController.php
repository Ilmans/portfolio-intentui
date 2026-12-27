<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {

        $projects = Inertia::optional(function () {
            return Project::whereStatus('publish')
                ->orderBy('sort_order')
                ->orderBy('id')
                ->paginate(9);
        });

        return inertia('project/index', [
            'projects' => $projects,
        ]);
    }
}
