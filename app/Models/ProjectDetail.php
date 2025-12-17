<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectDetail extends Model
{
    use HasFactory;

    protected $table = "project_details";

    protected $fillable = [
        'desc', 'quantity', 'price', 'project_id', 'store_id'
    ];

    public $timestamps = false;

    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}
