<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TransactionDetail extends Model
{
    use HasFactory;
    protected $table = "transaction_details";

    protected $fillable = [
        'code', 'product', 'quantity', 'purchase', 'price', 'profit', 'store_id', 'transaction_id'
    ];

    public $timestamps = false;

    public function transaction() {
        return $this->belongsTo(Transaction::class);
    }

    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}
