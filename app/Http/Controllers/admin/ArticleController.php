<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Topic;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    public function index()
    {
        $articles = Article::with('topic')->paginate(12);

        return inertia('admin/article/page', compact('articles'));
    }

    public function create()
    {
        $topics = Topic::all();

        return inertia('admin/article/create', compact('topics'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|min:15|max:100',
            'teaser' => 'required|string|max:255',
            'topic' => 'required|integer|exists:topics,id',
            'content' => 'required|string|min:100',
            'status' => 'required|in:published,draft',
        ]);

        Article::create([
            'title' => $validated['title'],
            'slug' => $this->uniqueSlug($validated['title']),
            'teaser' => $validated['teaser'],
            'topic_id' => $validated['topic'],
            'content' => $validated['content'],
            'status' => $validated['status'],
        ]);

        flash('Article successfully created.');

        return redirect(route('articles.index'));
    }

    public function edit($id)
    {
        $topics = Topic::all();
        $article = Article::with('topic')->findOrFail($id);

        return inertia('admin/article/edit', compact('topics', 'article'));
    }

    public function update(Request $request, $id)
    {
        $article = Article::findOrFail($id);
        $validated = $request->validate([
            'title' => 'required|string|min:15|max:100',
            'teaser' => 'required|string|max:255',
            'topic' => 'required|integer|exists:topics,id',
            'content' => 'required|string|min:100',
            'status' => 'required|in:published,draft',
        ]);

        $article->update([
            'title' => $validated['title'],
            'slug' => $this->uniqueSlug($validated['title'], $article),
            'teaser' => $validated['teaser'],
            'topic_id' => $validated['topic'],
            'content' => $validated['content'],
            'status' => $validated['status'],
        ]);

        flash('Article successfully updated.');

        return redirect(route('articles.index'));
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,gif,webp', 'max:5120'],
        ]);

        $path = $request->file('image')->store('articles/images', 'public');

        if ($path === false) {
            throw new \RuntimeException('The article image could not be saved.');
        }

        return response()->json([
            'url' => Storage::disk('public')->url($path),
        ]);
    }

    public function destroy($id)
    {
        Article::whereId($id)->delete();
        flash('Article successfully deleted.');

        return back();
    }

    private function uniqueSlug(string $title, ?Article $article = null): string
    {
        $baseSlug = Str::slug($title) ?: 'article';
        $slug = $baseSlug;
        $suffix = 2;

        while (
            Article::query()
                ->where('slug', $slug)
                ->when($article, fn ($query) => $query->where('id', '!=', $article->id))
                ->exists()
        ) {
            $slug = $baseSlug.'-'.$suffix++;
        }

        return $slug;
    }
}
