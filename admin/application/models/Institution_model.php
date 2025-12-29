<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Institution_model extends CI_Model
{
    protected $table = 'institutions'; 

    public function __construct()
    {
        parent::__construct();
        $this->load->database();
    }

    public function get_all_institutions()
    {
        return $this->db
            ->select('
                id,
                name_of_the_institution,
                name_of_the_headmasters,
                phone,
                name_of_the_correspondents,
                mobile,
                area,
                category
            ')
            ->from($this->table)
            ->order_by('id', 'ASC')
            ->get()
            ->result();
    }
}
