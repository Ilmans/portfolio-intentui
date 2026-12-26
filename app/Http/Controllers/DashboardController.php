<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Book;
use App\Models\Project;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        return inertia('dashboard', [
            'counts' => [
                'projects' => Project::count(),
                'articles' => Article::count(),
                'books' => Book::count(),
            ],
        ]);
    }
}
