<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Api extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();

        header("Access-Control-Allow-Origin: *");
        header("Access-Control-Allow-Headers: Content-Type, X-API-KEY, Authorization");
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

        // Handle Preflight OPTIONS request
        if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
            exit;
        }

        $this->load->model('Institution_model');
        header("Content-Type: application/json");
    }

    public function institutions()
    {
        $data = $this->Institution_model->get_all_institutions();

        echo json_encode([
            'status' => true,
            'data'   => $data
        ]);
    }
}
