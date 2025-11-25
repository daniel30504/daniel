import java.util.List;
import java.util.HashMap;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.view.JasperViewer;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.hibernate.Session;
import util.HibernateUtil;
import model.Mahasiswa;

public class ReportViewer {

    public static void showReport() {
        try {

            // 1. Ambil data Hibernate
            Session session = HibernateUtil.getSessionFactory().openSession();
            List<Mahasiswa> list = session.createQuery("from Mahasiswa").list();
            session.close();

            // 2. Buat datasource untuk JasperReports
            JRBeanCollectionDataSource dataSource = new JRBeanCollectionDataSource(list);

            // 3. Load file jrxml atau jasper
            JasperReport report = JasperCompileManager.compileReport(
                "src/report/reportMahasiswa.jrxml"
            );

            // 4. Parameter (bila ada)
            HashMap<String, Object> params = new HashMap<>();

            // 5. Fill report
            JasperPrint print = JasperFillManager.fillReport(report, params, dataSource);

            // 6. Tampilkan report
            JasperViewer.viewReport(print, false);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
