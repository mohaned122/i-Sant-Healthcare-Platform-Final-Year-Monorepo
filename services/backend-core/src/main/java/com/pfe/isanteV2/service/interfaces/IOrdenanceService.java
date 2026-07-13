package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Ordenance;

import java.util.List;

public interface IOrdenanceService {
    Ordenance addOrdenance(long idConsultation, List<String> meds);
    Ordenance updateOrdennance(Ordenance ordenance);
    Ordenance getOrdennance(long idConsultation);
}
