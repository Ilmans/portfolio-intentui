<?php

use App\Http\Middleware\HandleInertiaRequests;
use App\Models\Article;
use App\Models\Book;
use App\Models\Project;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

test('articles can be created with validated portfolio content', function () {
    $user = User::factory()->create();
    $topicId = DB::table('topics')->insertGetId(['name' => 'Development']);
    $content = str_repeat('Portfolio article content. ', 5);

    $response = $this
        ->actingAs($user)
        ->post('/admin/articles', [
            'title' => 'A useful portfolio article',
            'teaser' => 'A short introduction.',
            'topic' => $topicId,
            'content' => $content,
            'status' => 'published',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect('/admin/articles');

    $this->assertDatabaseHas('articles', [
        'title' => 'A useful portfolio article',
        'topic_id' => $topicId,
        'status' => 'published',
    ]);
});

test('article images can be uploaded for the markdown editor', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $this
        ->actingAs($user)
        ->postJson('/admin/articles/images', [
            'image' => UploadedFile::fake()->image('article.png'),
        ])
        ->assertOk()
        ->assertJsonStructure(['url']);

    expect(Storage::disk('public')->allFiles('articles/images'))->toHaveCount(1);
});

test('project order can be changed and is used by the public listing', function () {
    $user = User::factory()->create();
    $first = Project::create([
        'name' => 'First project',
        'description' => 'First project description',
        'tech_stack' => 'Laravel',
        'cover_url' => 'first.jpg',
        'status' => 'publish',
        'sort_order' => 1,
    ]);
    $second = Project::create([
        'name' => 'Second project',
        'description' => 'Second project description',
        'tech_stack' => 'React',
        'cover_url' => 'second.jpg',
        'status' => 'publish',
        'sort_order' => 2,
    ]);

    $this
        ->actingAs($user)
        ->from('/admin/projects')
        ->put('/admin/projects/reorder', ['project_ids' => [$second->id, $first->id]])
        ->assertSessionHasNoErrors()
        ->assertRedirect('/admin/projects');

    $this->assertDatabaseHas('projects', ['id' => $second->id, 'sort_order' => 1]);
    $this->assertDatabaseHas('projects', ['id' => $first->id, 'sort_order' => 2]);

    expect(
        Project::query()
            ->where('status', 'publish')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->pluck('id')
            ->all(),
    )->toBe([$second->id, $first->id]);
});

test('books can be created without an external URL', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->post('/admin/books', [
            'title' => 'A portfolio book',
            'about' => 'A short description of this book.',
            'cover_url' => UploadedFile::fake()->image('cover.jpg'),
            'pages' => 120,
            'status' => 'draft',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect('/admin/books');

    $this->assertDatabaseHas('books', [
        'title' => 'A portfolio book',
        'url' => null,
        'pages' => 120,
        'status' => 'draft',
    ]);
});

test('project covers accept webp images', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $this
        ->actingAs($user)
        ->post('/admin/projects', [
            'name' => 'A WebP project',
            'description' => 'A project with a WebP cover.',
            'tech_stack' => 'Laravel',
            'cover_url' => UploadedFile::fake()->image('cover.webp'),
            'url' => null,
            'status' => 'publish',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect('/admin/projects');

    $this->assertDatabaseHas('projects', ['name' => 'A WebP project']);
});

test('article slugs remain unique when titles are repeated', function () {
    $user = User::factory()->create();
    $topicId = DB::table('topics')->insertGetId(['name' => 'Development']);
    $article = [
        'title' => 'A repeated portfolio article title',
        'teaser' => 'A short introduction.',
        'topic' => $topicId,
        'content' => str_repeat('Portfolio article content. ', 5),
        'status' => 'published',
    ];

    $this->actingAs($user)->post('/admin/articles', $article)->assertRedirect('/admin/articles');
    $this->actingAs($user)->post('/admin/articles', $article)->assertRedirect('/admin/articles');

    $this->assertDatabaseHas('articles', ['slug' => 'a-repeated-portfolio-article-title']);
    $this->assertDatabaseHas('articles', ['slug' => 'a-repeated-portfolio-article-title-2']);
});

test('public book listing excludes non-published books', function () {
    config(['app.asset_url' => 'test-assets']);
    $version = app(HandleInertiaRequests::class)->version(Request::create('/books'));

    $publishedBook = Book::create([
        'title' => 'Published book',
        'about' => 'A public book.',
        'cover_url' => 'published.jpg',
        'url' => null,
        'pages' => 100,
        'status' => 'published',
    ]);

    Book::create([
        'title' => 'Draft book',
        'about' => 'A private book.',
        'cover_url' => 'draft.jpg',
        'url' => null,
        'pages' => 80,
        'status' => 'draft',
    ]);

    $this->get('/books', [
        'X-Inertia' => 'true',
        'X-Inertia-Version' => $version,
        'X-Inertia-Partial-Component' => 'book/index',
        'X-Inertia-Partial-Data' => 'books',
    ])
        ->assertOk()
        ->assertHeader('X-Inertia', 'true')
        ->assertJsonPath('component', 'book/index')
        ->assertJsonCount(1, 'props.books.data')
        ->assertJsonPath('props.books.data.0.id', $publishedBook->id);
});

test('draft articles are not available on public article routes', function () {
    $topicId = DB::table('topics')->insertGetId(['name' => 'Development']);
    $article = Article::create([
        'title' => 'A private portfolio article',
        'slug' => 'a-private-portfolio-article',
        'teaser' => 'A private teaser.',
        'topic_id' => $topicId,
        'content' => 'Draft content.',
        'status' => 'draft',
    ]);

    $this->get(route('articles.show.public', $article->slug))->assertNotFound();
});
