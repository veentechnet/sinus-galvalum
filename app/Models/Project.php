<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $table = "projects";

    protected $fillable = [
        'number', 'name', 'address', 'type', 'size', 'value', 'user_id', 'store_id'
    ];

    public $timestamps = false;

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function detail() {
        return $this->hasMany(ProjectDetail::class);
    }

    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    public static function boot() {
        parent::boot();

        static::deleting(function($project) {
             $project->detail()->delete();
        });
    }
}
